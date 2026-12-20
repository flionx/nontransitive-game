import { describe, expect, it } from "vitest";
import { getMoveResult } from "./get-move-result";

describe("get-move-result", () => {
  it("follows basic rules", () => {
    expect(getMoveResult(0, 0, 3)).toBe("draw");
    expect(getMoveResult(0, 1, 3)).toBe("win");
    expect(getMoveResult(0, 2, 3)).toBe("lose");
    expect(getMoveResult(1, 2, 3)).toBe("win");
  });

  it.each([3, 5, 7, 33, 101])("it follows rules for %i moves", (total) => {
    for (let player = 0; player < total; player++) {
      const wins = Array.from({ length: total }, (_, computer) =>
        getMoveResult(player, computer, total)
      ).filter((result) => result === "win");

      expect(wins).toHaveLength((total - 1) / 2);
    }
  });
});
