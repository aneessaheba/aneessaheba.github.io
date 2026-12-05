const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
// Solid glyphs for both sides; ︎ stops phones turning them into emoji.
const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const NAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };

export function Piece({ type, color }) {
  return (
    <span className={`piece ${color === 'w' ? 'piece-w' : 'piece-b'}`} aria-hidden="true">
      {GLYPH[type]}
      {'︎'}
    </span>
  );
}

export default function Board({ position, orientation, selected, targets, lastMove, checkSquare, disabled, onSquare }) {
  const ranks = orientation === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const files = orientation === 'w' ? FILES : [...FILES].reverse();

  return (
    <div className="board grid aspect-square w-full grid-cols-8 overflow-hidden rounded-xl border border-line shadow-lift" style={{ containerType: 'inline-size' }} role="grid" aria-label="Chess board">
      {ranks.map((rank, r) =>
        files.map((file, f) => {
          const sq = `${file}${rank}`;
          const piece = position[sq];
          const dark = (FILES.indexOf(file) + rank) % 2 === 1;
          const isTarget = targets.has(sq);
          const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq);
          const label = `${sq}${piece ? `, ${piece.color === 'w' ? 'white' : 'black'} ${NAME[piece.type]}` : ''}${isTarget ? ', legal move' : ''}`;

          return (
            <button
              key={sq}
              type="button"
              role="gridcell"
              aria-label={label}
              aria-pressed={selected === sq}
              disabled={disabled}
              onClick={() => onSquare(sq)}
              className="relative grid aspect-square place-items-center focus-visible:z-10 focus-visible:rounded-none"
              style={{ '--sq': '12.5cqw', background: `rgb(var(${dark ? '--sq-dark' : '--sq-light'}))`, cursor: disabled ? 'default' : piece || isTarget ? 'pointer' : 'default' }}
            >
              {isLast && <span className="absolute inset-0 bg-yellow-300/40" />}
              {selected === sq && <span className="absolute inset-0 bg-yellow-400/60" />}
              {checkSquare === sq && <span className="absolute inset-0" style={{ background: 'radial-gradient(circle, rgb(220 38 38 / 0.85) 0%, rgb(220 38 38 / 0.35) 55%, transparent 75%)' }} />}
              {f === 0 && (
                <span className="absolute left-[4%] top-[2%] font-mono text-[2.3cqw] font-medium leading-none" style={{ color: `rgb(var(${dark ? '--sq-light' : '--sq-dark'}))` }} aria-hidden="true">
                  {rank}
                </span>
              )}
              {r === 7 && (
                <span className="absolute bottom-[3%] right-[5%] font-mono text-[2.3cqw] font-medium leading-none" style={{ color: `rgb(var(${dark ? '--sq-light' : '--sq-dark'}))` }} aria-hidden="true">
                  {file}
                </span>
              )}
              {piece && <span className="relative"><Piece type={piece.type} color={piece.color} /></span>}
              {isTarget &&
                (piece ? (
                  <span className="absolute inset-[5%] rounded-full border-[0.9cqw] border-black/30" />
                ) : (
                  <span className="absolute h-[30%] w-[30%] rounded-full bg-black/25" />
                ))}
            </button>
          );
        })
      )}
    </div>
  );
}
