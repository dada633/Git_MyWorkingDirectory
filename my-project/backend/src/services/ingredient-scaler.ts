import type { Ingredient } from "../models/menu-types.js";

function formatQuantity(quantity: number): string {
  if (Number.isInteger(quantity)) return String(quantity);
  const rounded = Math.round(quantity * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(".", ",");
}

export function scaleIngredients(
  ingredients: Ingredient[],
  sourceServings: number,
  eaterCount: number
): Ingredient[] {
  return ingredients.map((ingredient) => {
    const quantity = (ingredient.quantity / sourceServings) * eaterCount;
    return {
      ...ingredient,
      quantity: Math.round(quantity * 100) / 100,
      displayQuantity: `${formatQuantity(quantity)}${ingredient.unit ? ` ${ingredient.unit}` : ""}`
    };
  });
}
