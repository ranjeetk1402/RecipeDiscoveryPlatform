using RecipeDiscoveryPlatform.Models;

namespace RecipeDiscoveryPlatform.Services.Interfaces;

public interface IRecipeService
{
    Task<IReadOnlyList<Recipe>> GetRecipesAsync(string? cuisine, string? ingredient, string? search, char? firstLetter, CancellationToken ct = default);
    Task<Recipe?> GetRecipeByIdAsync(string id, CancellationToken ct = default);
}
