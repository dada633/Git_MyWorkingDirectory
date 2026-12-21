import { describe, expect, it } from "vitest";
import { scaleIngredients } from "../../src/services/ingredient-scaler.js";

describe("ingredient scaling", () => {
  it("scales quantities proportionally to the eater count", () => {
    const ingredients = [{
      name: "Pasta",
      quantity: 80,
      unit: "g",
      displayQuantity: "80 g"
    }];
    expect(scaleIngredients(ingredients, 4, 8)[0]).toEqual({
      name: "Pasta",
      quantity: 160,
      unit: "g",
      displayQuantity: "160 g"
    });
  });
});
