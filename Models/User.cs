namespace RecipeDiscoveryPlatform.Models;

public sealed class User
{
    public string Id { get; init; } = "";
    public string Username { get; init; } = "";
    public List<string> FavoriteRecipeIds { get; init; } = [];
}
