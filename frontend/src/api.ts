import type { Recipe } from './types';

const USER_ID = '1';

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message || `Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

// REST is used for recipe browsing and filtering.
export async function getRecipes(filters: { cuisine?: string; ingredient?: string; search?: string }): Promise<Recipe[]> {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value?.trim()) params.set(key, value.trim());
  });
  const suffix = params.toString() ? `?${params.toString()}` : '';
  return readJson<Recipe[]>(await fetch(`/recipes${suffix}`));
}

// REST is also used to add a favorite. Details and favorite listing use GraphQL.
export async function addFavoriteRest(recipeId: string): Promise<void> {
  await readJson(await fetch(`/users/${USER_ID}/favorites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recipeId })
  }));
}

export { USER_ID };
