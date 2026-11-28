namespace RecipeDiscoveryPlatform.Models;

public sealed class Recipe
{
    public string Id { get; init; } = "";
    public string Name { get; init; } = "";
    public string Description { get; init; } = "";
    public List<Ingredient> Ingredients { get; init; } = [];
    public string Cuisine { get; init; } = "";
    // TheMealDB does not expose preparation time or difficulty in its free meal payload.
    public int? PreparationTimeMinutes { get; init; }
    public string? DifficultyLevel { get; init; }
    public string? ImageUrl { get; init; }
}
