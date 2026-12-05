import { chooseMove } from './engine.js';

self.onmessage = (e) => {
  const { id, fen, level } = e.data;
  const started = Date.now();
  const move = chooseMove(fen, level);
  // A short minimum delay so instant replies don't feel robotic.
  const wait = Math.max(0, 450 - (Date.now() - started));
  setTimeout(() => self.postMessage({ id, move }), wait);
};
