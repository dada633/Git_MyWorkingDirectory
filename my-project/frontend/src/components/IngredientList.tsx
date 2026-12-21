import type { Ingredient } from "../types";

export function IngredientList({
  ingredients,
  language
}: {
  ingredients: Ingredient[];
  language: "en" | "de";
}) {
  return (
    <section>
      <h3>{language === "en" ? "Ingredients" : "Zutaten"}</h3>
      <ul className="ingredient-list">
        {ingredients.map((ingredient) => (
          <li key={ingredient.name}>
            <span>{ingredient.name}</span>
            <strong>{ingredient.displayQuantity}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
