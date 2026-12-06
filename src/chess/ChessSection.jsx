import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { Mail, RotateCcw, Undo2 } from 'lucide-react';
import { profile } from '../data/profile.js';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import Board, { Piece } from './Board.jsx';

const LEVELS = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
];

function Segmented({ label, options, value, onChange }) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{label}</p>
      <div role="group" aria-label={label} className="flex rounded-full border border-line bg-bg p-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`flex-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${value === o.id ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function outcome(game, playerColor) {
  if (game.isCheckmate()) {
    return game.turn() === playerColor
      ? { title: 'Checkmate. My bot wins this one.', won: false }
      : { title: 'Checkmate. You beat my bot!', won: true };
  }
  if (game.isStalemate()) return { title: 'Stalemate. It’s a draw.' };
  if (game.isThreefoldRepetition()) return { title: 'Draw by repetition.' };
  if (game.isInsufficientMaterial()) return { title: 'Draw. Not enough pieces left to mate.' };
  if (game.isDraw()) return { title: 'Draw by the fifty-move rule.' };
  return null;
}

export default function ChessSection() {
  const gameRef = useRef(null);
  if (!gameRef.current) gameRef.current = new Chess();
  const game = gameRef.current;

  const [, refresh] = useReducer((n) => n + 1, 0);
  const [playerColor, setPlayerColor] = useState('w');
  const [level, setLevel] = useState('medium');
  const [selected, setSelected] = useState(null);
  const [promotion, setPromotion] = useState(null); // { from, to } waiting for a piece choice
  const [thinking, setThinking] = useState(false);
  const workerRef = useRef(null);
  const requestId = useRef(0);
  const movesEndRef = useRef(null);

  const fen = game.fen();
  const over = game.isGameOver();
  const result = over ? outcome(game, playerColor) : null;
  const history = game.history({ verbose: true });
  const lastMove = history[history.length - 1] || null;
  const myTurn = !over && game.turn() === playerColor;

  // The engine lives in a Web Worker so thinking never freezes the page.
  useEffect(() => {
    const worker = new Worker(new URL('./engine.worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (e) => {
      if (e.data.id !== requestId.current) return; // answer to a position we've moved on from
      if (e.data.move) {
        try {
          gameRef.current.move(e.data.move);
        } catch {
          // ignore a move that no longer fits the position
        }
      }
      setThinking(false);
      refresh();
    };
    workerRef.current = worker;
    return () => worker.terminate();
  }, []);

  // Whenever it's the bot's turn, ask the engine for a move.
  useEffect(() => {
    if (over || game.turn() === playerColor) {
      setThinking(false);
      return;
    }
    const id = ++requestId.current;
    setThinking(true);
    workerRef.current?.postMessage({ id, fen, level });
  }, [fen, playerColor, level, over, game]);

  useEffect(() => {
    const el = movesEndRef.current?.parentElement;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history.length]);

  const position = useMemo(() => {
    const map = {};
    for (const row of game.board()) for (const p of row) if (p) map[p.square] = p;
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen]);

  const legal = useMemo(() => (selected && myTurn ? game.moves({ square: selected, verbose: true }) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selected, fen, myTurn]);
  const targets = useMemo(() => new Set(legal.map((m) => m.to)), [legal]);

  const checkSquare = useMemo(() => {
    if (!game.inCheck()) return null;
    return Object.values(position).find((p) => p.type === 'k' && p.color === game.turn())?.square || null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, position]);

  const play = (from, to, promo) => {
    try {
      game.move({ from, to, promotion: promo });
    } catch {
      return;
    }
    setSelected(null);
    setPromotion(null);
    refresh();
  };

  const onSquare = (sq) => {
    if (!myTurn || promotion) return;
    if (selected && targets.has(sq)) {
      const needsChoice = legal.some((m) => m.to === sq && m.promotion);
      if (needsChoice) setPromotion({ from: selected, to: sq });
      else play(selected, sq);
      return;
    }
    const piece = position[sq];
    setSelected(piece && piece.color === playerColor && sq !== selected ? sq : null);
  };

  const reset = (color = playerColor) => {
    requestId.current++;
    game.reset();
    setPlayerColor(color);
    setSelected(null);
    setPromotion(null);
    setThinking(false);
    refresh();
  };

  const playerHasMoved = history.some((m) => m.color === playerColor);
  const undo = () => {
    if (!playerHasMoved) return;
    requestId.current++;
    // Take back the bot's reply too, so it's the player's turn again.
    if (game.turn() === playerColor) game.undo();
    game.undo();
    setSelected(null);
    setPromotion(null);
    setThinking(false);
    refresh();
  };

  let status;
  if (result) status = result.title;
  else if (thinking) status = 'My bot is thinking…';
  else if (game.inCheck()) status = 'You’re in check. Your move.';
  else status = history.length ? 'Your move.' : `You play ${playerColor === 'w' ? 'White' : 'Black'}. ${playerColor === 'w' ? 'Make the first move.' : ''}`;

  const pairs = [];
  for (let i = 0; i < history.length; i += 2) pairs.push([history[i], history[i + 1]]);

  return (
    <Section
      id="chess"
      className="border-t-0 !pt-10 sm:!pt-12"
      eyebrow="Chess"
      title="Play me at chess."
      intro="Or rather, my bot: a small alpha-beta engine that runs right here in your browser and plays for me around the clock. Tap a piece, then tap where it should go."
    >
      <Reveal className="grid items-start gap-8 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-12">
        <div className="relative mx-auto w-full max-w-[560px]">
          <Board position={position} orientation={playerColor} selected={selected} targets={targets} lastMove={lastMove} checkSquare={checkSquare} disabled={!myTurn || Boolean(promotion)} onSquare={onSquare} />

          {promotion && (
            <div className="absolute inset-0 grid place-items-center rounded-xl bg-black/45 backdrop-blur-[2px]">
              <div className="card p-4 text-center" role="dialog" aria-label="Choose a piece to promote to">
                <p className="mb-3 text-sm font-medium">Promote your pawn to</p>
                <div className="flex gap-2" style={{ containerType: 'normal' }}>
                  {['q', 'r', 'b', 'n'].map((t) => (
                    <button key={t} type="button" onClick={() => play(promotion.from, promotion.to, t)} aria-label={{ q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight' }[t]} className="grid h-14 w-14 place-items-center rounded-lg hover:brightness-95" style={{ '--sq': '3.2rem', background: 'rgb(var(--sq-dark))' }}>
                      <Piece type={t} color={playerColor} />
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setPromotion(null)} className="mt-3 text-sm text-muted underline underline-offset-2">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <img src={profile.photo} alt="" className="h-12 w-12 rounded-full object-cover object-top" />
            <div>
              <p className="font-display text-xl font-medium leading-tight">Anees's bot</p>
              <p className="text-sm text-muted">Playing {playerColor === 'w' ? 'Black' : 'White'} · {LEVELS.find((l) => l.id === level).label}</p>
            </div>
          </div>

          <p className={`mt-5 rounded-xl px-4 py-3 font-medium ${result ? 'bg-accent-soft text-accent' : 'bg-sunken'}`} role="status" aria-live="polite">
            {status}
          </p>
          {result?.won && (
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent('I beat your chess bot')}`} className="btn-primary mt-3 w-full">
              <Mail className="h-4 w-4" />
              Tell me about it
            </a>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Segmented label="You play" options={[{ id: 'w', label: 'White' }, { id: 'b', label: 'Black' }]} value={playerColor} onChange={(c) => c !== playerColor && reset(c)} />
            <Segmented label="Difficulty" options={LEVELS} value={level} onChange={setLevel} />
          </div>

          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => reset()} className="btn-ghost flex-1">
              <RotateCcw className="h-4 w-4" />
              New game
            </button>
            <button type="button" onClick={undo} disabled={!playerHasMoved} className="btn-ghost flex-1 disabled:opacity-40">
              <Undo2 className="h-4 w-4" />
              Undo
            </button>
          </div>

          <div className="mt-5">
            <p className="mb-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">Moves</p>
            <ol className="max-h-44 overflow-y-auto rounded-xl border border-line bg-bg px-3 py-2 font-mono text-sm">
              {pairs.length === 0 && <li className="py-1 text-muted">No moves yet.</li>}
              {pairs.map(([white, black], i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr_1fr] py-0.5">
                  <span className="text-muted">{i + 1}.</span>
                  <span>{white.san}</span>
                  <span>{black?.san}</span>
                </li>
              ))}
              <li ref={movesEndRef} aria-hidden="true" />
            </ol>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
