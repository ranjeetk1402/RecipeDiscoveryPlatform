namespace RecipeDiscoveryPlatform.Repositories;

public interface IFavoriteRepository
{
    IReadOnlyCollection<string> GetFavoriteIds(string userId);
    bool Add(string userId, string recipeId);
}
