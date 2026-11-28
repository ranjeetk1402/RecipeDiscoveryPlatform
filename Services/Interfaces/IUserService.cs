using RecipeDiscoveryPlatform.Models;

namespace RecipeDiscoveryPlatform.Services.Interfaces;

public interface IUserService
{
    Task<IReadOnlyList<Recipe>> GetFavoritesAsync(string userId, CancellationToken ct = default);
    Task<bool> AddFavoriteAsync(string userId, string recipeId, CancellationToken ct = default);
}
