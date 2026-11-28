using RecipeDiscoveryPlatform.Models;
using RecipeDiscoveryPlatform.Services.Interfaces;

namespace RecipeDiscoveryPlatform.GraphQL;

public sealed class Query
{
    public Task<IReadOnlyList<Recipe>> GetRecipesAsync(
        string? cuisine,
        string? ingredient,
        string? search,
        [Service] IRecipeService recipeService,
        CancellationToken ct) =>
        recipeService.GetRecipesAsync(cuisine, ingredient, search, null, ct);

    public Task<Recipe?> GetRecipeByIdAsync(
        string id,
        [Service] IRecipeService recipeService,
        CancellationToken ct) =>
        recipeService.GetRecipeByIdAsync(id, ct);

    public Task<IReadOnlyList<Recipe>> GetFavoriteRecipesAsync(
        string userId,
        [Service] IUserService userService,
        CancellationToken ct) =>
        userService.GetFavoritesAsync(userId, ct);
}
