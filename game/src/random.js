// Small shuffling helpers shared by the round and tile builders.

export function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickDistinct(items, count, exclude = []) {
  const banned = new Set(exclude);
  const pool = shuffled(items.filter((item) => !banned.has(item)));
  return pool.slice(0, count);
}
