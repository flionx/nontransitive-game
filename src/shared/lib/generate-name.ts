import { adjectives, animals, uniqueNamesGenerator } from "unique-names-generator";

const buildName = (withAdjective = false) =>
  uniqueNamesGenerator({
    dictionaries: withAdjective ? [adjectives, animals] : [animals],
    style: "capital",
    separator: " "
  });

export function generateName(taken: string[] = []) {
  const used = new Set(taken.map((t) => t.toLowerCase()));

  for (let i = 0; i < 100; i++) {
    const name = buildName(i > 30);

    if (name.length <= 20 && !used.has(name.toLowerCase())) {
      return name;
    }
  }

  return `Move ${taken.length + 1}`;
}
