import { describe, expect, it } from "vitest";
import { generateMenus } from "../../src/services/menu-generator.js";
import type { Recipe } from "../../src/models/menu-types.js";

const base = (id: string, vegetarian: boolean, minutes: number): Recipe => ({
  id,
  name: id,
  sourceUrl: "https://www.chefkoch.de/",
  sourceAttribution: "Chefkoch",
  vegetarian,
  preparationTimeMinutes: minutes,
  sourceServings: 4,
  ingredients: [],
  preparationSteps: []
});

describe("recipe normalization", () => {
  it("filters non-vegetarian recipes and recipes over 30 minutes", () => {
    expect(() =>
      generateMenus([
        base("1", true, 20),
        base("2", true, 30),
        base("3", false, 15),
        base("4", true, 31)
      ], 2)
    ).toThrow("Fewer than three");
  });

  it("accepts exactly three valid recipes", () => {
    const menus = generateMenus([
      base("1", true, 20),
      base("2", true, 30),
      base("3", true, 15)
    ], 2);
    expect(menus).toHaveLength(3);
  });
});
