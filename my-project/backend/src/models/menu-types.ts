export interface Ingredient {
  name: string;
  quantity: number;
  unit: string | null;
  displayQuantity: string;
  nameTranslations?: { en: string; de: string };
}

export interface PreparationStep {
  position: number;
  instruction: string;
  instructionTranslations?: { en: string; de: string };
}

export type Language = "en" | "de";

export interface Recipe {
  id: string;
  name: string;
  sourceUrl: string;
  sourceAttribution: string;
  vegetarian: boolean;
  preparationTimeMinutes: number;
  sourceServings: number;
  ingredients: Ingredient[];
  preparationSteps: PreparationStep[];
  nameTranslations?: { en: string; de: string };
  photoUrl?: string;
  photoAltText?: { en: string; de: string };
}

export interface Menu {
  id: string;
  name: string;
  preparationTimeMinutes: number;
  ingredients: Ingredient[];
  preparationSteps: PreparationStep[];
  sources: Array<{ name: string; url: string }>;
  photo: { url: string; altText: string };
}
