import type { Recipe } from "../models/menu-types.js";

const catalog: Recipe[] = [
  {
    id: "one-pan-tomato-pasta",
    name: "One-Pan Tomato Pasta",
    nameTranslations: { en: "One-Pan Tomato Pasta", de: "Tomaten-Pasta aus einer Pfanne" },
    photoUrl: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601",
    photoAltText: { en: "Tomato pasta with spinach", de: "Tomatenpasta mit Spinat" },
    sourceUrl: "https://www.chefkoch.de/rs/s0/vegetarische+nudeln/Rezepte.html",
    sourceAttribution: "Chefkoch vegetarian pasta category",
    vegetarian: true,
    preparationTimeMinutes: 25,
    sourceServings: 4,
    ingredients: [
      { name: "pasta", quantity: 80, unit: "g", displayQuantity: "80 g" },
      { name: "cherry tomatoes", quantity: 125, unit: "g", displayQuantity: "125 g" },
      { name: "baby spinach", quantity: 50, unit: "g", displayQuantity: "50 g" },
      { name: "garlic", quantity: 1, unit: "clove", displayQuantity: "1 clove" },
      { name: "olive oil", quantity: 1, unit: "tbsp", displayQuantity: "1 tbsp" }
    ],
    preparationSteps: [
      { position: 1, instruction: "Boil the pasta in salted water until just tender.", instructionTranslations: { en: "Boil the pasta in salted water until just tender.", de: "Die Pasta in Salzwasser bissfest kochen." } },
      { position: 2, instruction: "Gently cook the chopped garlic and tomatoes in olive oil.", instructionTranslations: { en: "Gently cook the chopped garlic and tomatoes in olive oil.", de: "Knoblauch und Tomaten in Olivenöl kurz anschwitzen." } },
      { position: 3, instruction: "Drain the pasta, toss with tomatoes and spinach, and serve.", instructionTranslations: { en: "Drain the pasta, toss with tomatoes and spinach, and serve.", de: "Pasta abgießen, mit Tomaten und Spinat vermengen und servieren." } }
    ]
  },
  {
    id: "chickpea-curry",
    name: "Creamy Chickpea Curry",
    nameTranslations: { en: "Creamy Chickpea Curry", de: "Cremiges Kichererbsen-Curry" },
    photoUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    photoAltText: { en: "Chickpea curry with spinach", de: "Kichererbsen-Curry mit Spinat" },
    sourceUrl: "https://www.chefkoch.de/rs/s0/vegetarisches+curry/Rezepte.html",
    sourceAttribution: "Chefkoch vegetarian curry category",
    vegetarian: true,
    preparationTimeMinutes: 30,
    sourceServings: 4,
    ingredients: [
      { name: "chickpeas", quantity: 200, unit: "g", displayQuantity: "200 g" },
      { name: "tomato passata", quantity: 150, unit: "ml", displayQuantity: "150 ml" },
      { name: "spinach", quantity: 100, unit: "g", displayQuantity: "100 g" },
      { name: "curry powder", quantity: 1, unit: "tsp", displayQuantity: "1 tsp" },
      { name: "coconut milk", quantity: 100, unit: "ml", displayQuantity: "100 ml" }
    ],
    preparationSteps: [
      { position: 1, instruction: "Heat curry powder briefly in a large pan.", instructionTranslations: { en: "Heat curry powder briefly in a large pan.", de: "Currypulver kurz in einer großen Pfanne erhitzen." } },
      { position: 2, instruction: "Add chickpeas, passata, and coconut milk; simmer until hot.", instructionTranslations: { en: "Add chickpeas, passata, and coconut milk; simmer until hot.", de: "Kichererbsen, Passata und Kokosmilch hinzufügen und heiß werden lassen." } },
      { position: 3, instruction: "Fold in spinach and serve once it has wilted.", instructionTranslations: { en: "Fold in spinach and serve once it has wilted.", de: "Spinat unterheben und servieren, sobald er zusammengefallen ist." } }
    ]
  },
  {
    id: "bean-tacos",
    name: "Smoky Bean Tacos",
    nameTranslations: { en: "Smoky Bean Tacos", de: "Rauchige Bohnen-Tacos" },
    photoUrl: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b",
    photoAltText: { en: "Vegetarian bean tacos", de: "Vegetarische Bohnen-Tacos" },
    sourceUrl: "https://www.chefkoch.de/rs/s0/vegetarische+tacos/Rezepte.html",
    sourceAttribution: "Chefkoch vegetarian tacos category",
    vegetarian: true,
    preparationTimeMinutes: 20,
    sourceServings: 4,
    ingredients: [
      { name: "corn tortillas", quantity: 3, unit: "pieces", displayQuantity: "3 pieces" },
      { name: "kidney beans", quantity: 125, unit: "g", displayQuantity: "125 g" },
      { name: "red cabbage", quantity: 75, unit: "g", displayQuantity: "75 g" },
      { name: "lime", quantity: 0.25, unit: "piece", displayQuantity: "1/4 piece" },
      { name: "yogurt", quantity: 2, unit: "tbsp", displayQuantity: "2 tbsp" }
    ],
    preparationSteps: [
      { position: 1, instruction: "Warm the beans and tortillas in separate pans.", instructionTranslations: { en: "Warm the beans and tortillas in separate pans.", de: "Bohnen und Tortillas getrennt erwärmen." } },
      { position: 2, instruction: "Fill the tortillas with beans and shredded red cabbage.", instructionTranslations: { en: "Fill the tortillas with beans and shredded red cabbage.", de: "Tortillas mit Bohnen und Rotkohl füllen." } },
      { position: 3, instruction: "Finish with yogurt and a squeeze of lime.", instructionTranslations: { en: "Finish with yogurt and a squeeze of lime.", de: "Mit Joghurt und Limettensaft abschließen." } }
    ]
  },
  {
    id: "feta-couscous",
    name: "Feta Couscous Bowl",
    nameTranslations: { en: "Feta Couscous Bowl", de: "Couscous-Bowl mit Feta" },
    photoUrl: "https://images.unsplash.com/photo-1547592180-85f173990554",
    photoAltText: { en: "Couscous bowl with feta and vegetables", de: "Couscous-Bowl mit Feta und Gemüse" },
    sourceUrl: "https://www.chefkoch.de/rs/s0/vegetarischer+couscous/Rezepte.html",
    sourceAttribution: "Chefkoch vegetarian couscous category",
    vegetarian: true,
    preparationTimeMinutes: 15,
    sourceServings: 4,
    ingredients: [
      { name: "couscous", quantity: 50, unit: "g", displayQuantity: "50 g" },
      { name: "cucumber", quantity: 0.25, unit: "piece", displayQuantity: "1/4 piece" },
      { name: "tomato", quantity: 1, unit: "piece", displayQuantity: "1 piece" },
      { name: "feta", quantity: 50, unit: "g", displayQuantity: "50 g" },
      { name: "lemon juice", quantity: 1, unit: "tbsp", displayQuantity: "1 tbsp" }
    ],
    preparationSteps: [
      { position: 1, instruction: "Cover couscous with hot stock and rest until tender.", instructionTranslations: { en: "Cover couscous with hot stock and rest until tender.", de: "Couscous mit heißer Brühe übergießen und quellen lassen." } },
      { position: 2, instruction: "Chop cucumber and tomato, then fold them into the couscous.", instructionTranslations: { en: "Chop cucumber and tomato, then fold them into the couscous.", de: "Gurke und Tomate würfeln und unter den Couscous heben." } },
      { position: 3, instruction: "Add feta and lemon juice, then season to taste.", instructionTranslations: { en: "Add feta and lemon juice, then season to taste.", de: "Feta und Zitronensaft hinzufügen und abschmecken." } }
    ]
  }
];

export class ChefkochConnector {
  async getApprovedCatalog(): Promise<Recipe[]> {
    return catalog;
  }
}
