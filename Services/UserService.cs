using RecipeDiscoveryPlatform.Models;
using RecipeDiscoveryPlatform.Repositories;
using RecipeDiscoveryPlatform.Services.Interfaces;

namespace RecipeDiscoveryPlatform.Services;

public sealed class UserService(IFavoriteRepository repository, IRecipeService recipeService) : IUserService
{
    public async Task<IReadOnlyList<Recipe>> GetFavoritesAsync(string userId, CancellationToken ct = default)
    {
        var ids = repository.GetFavoriteIds(userId);
        var tasks = ids.Select(id => recipeService.GetRecipeByIdAsync(id, ct));
        var recipes = await Task.WhenAll(tasks);
        return recipes.Where(r => r is not null).Cast<Recipe>().ToList();
    }

    public async Task<bool> AddFavoriteAsync(string userId, string recipeId, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(userId) || string.IsNullOrWhiteSpace(recipeId))
            throw new ArgumentException("User ID and recipe ID are required.");

        var recipe = await recipeService.GetRecipeByIdAsync(recipeId, ct);
        if (recipe is null) return false;
        return repository.Add(userId, recipeId);
    }
}
