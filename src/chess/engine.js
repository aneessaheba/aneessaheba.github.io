// A small chess engine: alpha-beta search with piece-square evaluation.
// Runs inside a Web Worker so the page stays responsive while it thinks.
//
// For speed this uses chess.js internals (_moves, _makeMove, _undoMove, _board),
// which are about 50x faster than the public API. They are not a stable API,
// so chess.js is pinned to an exact version in package.json.
import { Chess } from 'chess.js';

const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const MATE = 100000;

// Piece-square tables from White's side, a8 first.
const PST = {
  p: [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  n: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  b: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  r: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0,
  ],
  q: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20,
  ],
  k: [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20,
  ],
  // King table once the queens are off and material is low.
  kEnd: [
    -50, -40, -30, -20, -20, -30, -40, -50,
    -30, -20, -10, 0, 0, -10, -20, -30,
    -30, -10, 20, 30, 30, 20, -10, -30,
    -30, -10, 30, 40, 40, 30, -10, -30,
    -30, -10, 30, 40, 40, 30, -10, -30,
    -30, -10, 20, 30, 30, 20, -10, -30,
    -30, -30, 0, 0, 0, 0, -30, -30,
    -50, -30, -30, -30, -30, -30, -30, -50,
  ],
};

// Score in centipawns from White's point of view.
function evaluate(chess) {
  const board = chess._board; // 0x88 layout: index = rank * 16 + file, rank 0 is the 8th rank
  let score = 0;
  let material = 0;
  let whiteKing = -1;
  let blackKing = -1;
  for (let i = 0; i < 120; i++) {
    if (i & 0x88) {
      i += 7;
      continue;
    }
    const piece = board[i];
    if (!piece) continue;
    const white = piece.color === 'w';
    const idx = white ? (i >> 4) * 8 + (i & 7) : (7 - (i >> 4)) * 8 + (i & 7);
    if (piece.type === 'k') {
      if (white) whiteKing = idx;
      else blackKing = idx;
      continue;
    }
    material += VALUE[piece.type];
    const v = VALUE[piece.type] + PST[piece.type][idx];
    score += white ? v : -v;
  }
  const kingTable = material <= 2600 ? PST.kEnd : PST.k;
  if (whiteKing >= 0) score += kingTable[whiteKing];
  if (blackKing >= 0) score -= kingTable[blackKing];
  return score;
}

function orderScore(m) {
  let s = 0;
  if (m.captured) s += 10 * VALUE[m.captured] - VALUE[m.piece];
  if (m.promotion) s += VALUE[m.promotion];
  return s;
}

const ordered = (moves) => moves.sort((a, b) => orderScore(b) - orderScore(a));

class Timeout extends Error {}

function quiesce(chess, alpha, beta, depth, ctx) {
  const stand = evaluate(chess) * (chess._turn === 'w' ? 1 : -1);
  if (depth === 0) return stand;
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  const captures = ordered(chess._moves().filter((m) => m.captured));
  for (const m of captures) {
    chess._makeMove(m);
    const score = -quiesce(chess, -beta, -alpha, depth - 1, ctx);
    chess._undoMove();
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function negamax(chess, depth, alpha, beta, ply, ctx) {
  if ((++ctx.nodes & 1023) === 0 && Date.now() > ctx.deadline) throw new Timeout();
  const moves = chess._moves();
  if (moves.length === 0) return chess.inCheck() ? -MATE + ply : 0;
  if (depth === 0) return quiesce(chess, alpha, beta, ctx.quiesceDepth, ctx);
  for (const m of ordered(moves)) {
    chess._makeMove(m);
    const score = -negamax(chess, depth - 1, -beta, -alpha, ply + 1, ctx);
    chess._undoMove();
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

// slack: how many centipawns worse than the best move the bot may still play.
// blunder: chance of playing a completely random move.
const LEVELS = {
  easy: { depth: 1, quiesceDepth: 0, timeMs: 500, slack: 90, blunder: 0.2 },
  medium: { depth: 2, quiesceDepth: 3, timeMs: 1500, slack: 25, blunder: 0 },
  hard: { depth: 5, quiesceDepth: 4, timeMs: 2000, slack: 0, blunder: 0 },
};

const square = (i) => 'abcdefgh'[i & 7] + (8 - (i >> 4));
const pick = (m) => ({ from: square(m.from), to: square(m.to), promotion: m.promotion });

// Returns { from, to, promotion } for the side to move, or null if the game is over.
export function chooseMove(fen, level = 'medium') {
  const cfg = LEVELS[level] || LEVELS.medium;
  const chess = new Chess(fen);
  const rootMoves = chess._moves();
  if (!rootMoves.length) return null;

  if (cfg.blunder && Math.random() < cfg.blunder) {
    return pick(rootMoves[Math.floor(Math.random() * rootMoves.length)]);
  }

  // Shuffle first so equal moves don't always come out in the same order.
  for (let i = rootMoves.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rootMoves[i], rootMoves[j]] = [rootMoves[j], rootMoves[i]];
  }
  let moves = ordered(rootMoves);

  const ctx = { nodes: 0, deadline: Date.now() + cfg.timeMs, quiesceDepth: cfg.quiesceDepth };
  let best = [{ move: moves[0], score: 0 }];

  // Iterative deepening: keep the result of the deepest search that finished in time.
  for (let depth = 1; depth <= cfg.depth; depth++) {
    const scored = [];
    let top = -MATE;
    let timedOut = false;
    for (const m of moves) {
      // Moves more than "slack" below the best so far can be cut off early.
      const alpha = Math.max(-MATE, top - cfg.slack - 1);
      chess._makeMove(m);
      let score;
      try {
        score = -negamax(chess, depth - 1, -MATE, -alpha, 1, ctx);
      } catch (e) {
        if (!(e instanceof Timeout)) throw e;
        timedOut = true;
      }
      chess._undoMove();
      if (timedOut) break;
      scored.push({ move: m, score });
      if (score > top) top = score;
    }
    if (timedOut) {
      // The search unwound by exception, so rebuild the position before stopping.
      chess.load(fen);
      break;
    }
    scored.sort((a, b) => b.score - a.score);
    best = scored;
    moves = scored.map((s) => s.move);
    if (top > MATE - 100) break; // found a forced mate
  }

  const top = best[0].score;
  const pool = best.filter((s) => top - s.score <= cfg.slack);
  return pick(pool[Math.floor(Math.random() * pool.length)].move);
}
