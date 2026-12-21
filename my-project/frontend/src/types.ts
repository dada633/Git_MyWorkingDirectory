export interface Ingredient {
  name: string;
  quantity: number;
  unit: string | null;
  displayQuantity: string;
}

export interface PreparationStep {
  position: number;
  instruction: string;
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
