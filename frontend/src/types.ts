export interface Ingredient {
  name: string;
  measure: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  cuisine: string;
  preparationTimeMinutes?: number | null;
  difficultyLevel?: string | null;
  imageUrl?: string | null;
}
