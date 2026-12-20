import { randomInt } from "./random-int";

const START = [
  "Ar",
  "Or",
  "Bel",
  "Col",
  "Dar",
  "Tal",
  "Gor",
  "Kal",
  "Tol",
  "Vel",
  "El",
  "Mor",
  "Os",
  "Zan"
];
const MIDDLE = ["a", "o", "e", "i", "u", ""];
const END = ["dan", "dor", "gan", "gon", "mir", "nar", "nir", "nix", "ron", "ris", "vex"];

const pick = (items: string[]) => items[randomInt(items.length)];
const buildName = () => pick(START) + pick(MIDDLE) + pick(END);

export function generateName(taken: string[] = []) {
  const used = new Set(taken.map((t) => t.toLowerCase()));
  let name = buildName();

  while (used.has(name.toLowerCase())) {
    name = used.size < 250 ? buildName() : `${buildName()} ${buildName()}}`;
  }

  return name;
}
