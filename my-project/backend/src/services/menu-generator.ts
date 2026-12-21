import type { Language, Menu, Recipe } from "../models/menu-types.js";
import { scaleIngredients } from "./ingredient-scaler.js";

export function generateMenus(
  recipes: Recipe[],
  eaterCount: number,
  language: Language = "en"
): Menu[] {
  const valid = recipes
    .filter((recipe) => recipe.vegetarian)
    .filter((recipe) => recipe.preparationTimeMinutes <= 30);

  if (valid.length < 3) {
    throw new Error("Fewer than three valid vegetarian recipes are available.");
  }

  const germanIngredientNames: Record<string, string> = {
    pasta: "Nudeln",
    "cherry tomatoes": "Cherrytomaten",
    "baby spinach": "Babyspinat",
    garlic: "Knoblauch",
    "olive oil": "Olivenöl",
    chickpeas: "Kichererbsen",
    "tomato passata": "Tomatenpassata",
    spinach: "Spinat",
    "curry powder": "Currypulver",
    "coconut milk": "Kokosmilch",
    "corn tortillas": "Maistortillas",
    "kidney beans": "Kidneybohnen",
    "red cabbage": "Rotkohl",
    lime: "Limette",
    yogurt: "Joghurt",
    couscous: "Couscous",
    cucumber: "Gurke",
    tomato: "Tomate",
    feta: "Feta",
    "lemon juice": "Zitronensaft"
  };

  return valid.slice(0, 3).map((recipe) => ({
    id: `${recipe.id}-${eaterCount}`,
    name: recipe.nameTranslations?.[language] ?? recipe.name,
    preparationTimeMinutes: recipe.preparationTimeMinutes,
    ingredients: scaleIngredients(recipe.ingredients, recipe.sourceServings, eaterCount)
      .map((ingredient) => ({
        ...ingredient,
        name: language === "de"
          ? germanIngredientNames[ingredient.name] ?? ingredient.name
          : ingredient.nameTranslations?.en ?? ingredient.name
      })),
    preparationSteps: recipe.preparationSteps.map((step) => ({
      position: step.position,
      instruction: step.instructionTranslations?.[language] ?? step.instruction
    })),
    sources: [{
      name: language === "de"
        ? `Chefkoch-Kategorie: ${recipe.nameTranslations?.de ?? recipe.name}`
        : recipe.sourceAttribution,
      url: recipe.sourceUrl
    }],
    photo: {
      url: recipe.photoUrl ?? "https://images.unsplash.com/photo-1547592180-85f173990554",
      altText: recipe.photoAltText?.[language] ?? recipe.name
    }
  }));
}
