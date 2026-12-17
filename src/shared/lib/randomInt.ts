export function randomInt(max: number) {
  return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}
