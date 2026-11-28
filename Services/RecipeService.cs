using RecipeDiscoveryPlatform.ExternalServices;
using RecipeDiscoveryPlatform.Models;
using RecipeDiscoveryPlatform.Services.Interfaces;

namespace RecipeDiscoveryPlatform.Services;

public sealed class RecipeService(MealDbClient mealDbClient) : IRecipeService
{
    public async Task<IReadOnlyList<Recipe>> GetRecipesAsync(
        string? cuisine, string? ingredient, string? search, char? firstLetter, CancellationToken ct = default)
    {
        IReadOnlyList<Recipe> recipes;

        if (!string.IsNullOrWhiteSpace(cuisine))
            recipes = await mealDbClient.FilterByAreaAsync(cuisine, ct);
        else if (!string.IsNullOrWhiteSpace(ingredient))
            recipes = await mealDbClient.FilterByIngredientAsync(ingredient, ct);
        else if (!string.IsNullOrWhiteSpace(search))
            recipes = await mealDbClient.SearchByNameAsync(search, ct);
        else
            // The free API's search.php?f= endpoint is used as a bounded default listing.
            recipes = await mealDbClient.SearchByFirstLetterAsync(firstLetter ?? 'a', ct);

        if (!string.IsNullOrWhiteSpace(ingredient))
            recipes = recipes.Where(r => r.Ingredients.Any(i =>
                i.Name.Contains(ingredient, StringComparison.OrdinalIgnoreCase))).ToList();

        if (!string.IsNullOrWhiteSpace(cuisine))
            recipes = recipes.Where(r => r.Cuisine.Equals(cuisine, StringComparison.OrdinalIgnoreCase)).ToList();

        if (!string.IsNullOrWhiteSpace(search))
            recipes = recipes.Where(r => r.Name.Contains(search, StringComparison.OrdinalIgnoreCase)).ToList();

        return recipes;
    }

    public Task<Recipe?> GetRecipeByIdAsync(string id, CancellationToken ct = default) =>
        mealDbClient.GetByIdAsync(id, ct);
}
