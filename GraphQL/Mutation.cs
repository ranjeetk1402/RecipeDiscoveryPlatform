using RecipeDiscoveryPlatform.Services.Interfaces;

namespace RecipeDiscoveryPlatform.GraphQL;

public sealed class Mutation
{
    public async Task<AddFavoritePayload> AddFavoriteAsync(
        string userId,
        string recipeId,
        [Service] IUserService userService,
        CancellationToken ct)
    {
        var added = await userService.AddFavoriteAsync(userId, recipeId, ct);
        return new AddFavoritePayload(added, added
            ? "Recipe added to favorites."
            : "Recipe does not exist or is already in favorites.");
    }
}

public sealed record AddFavoritePayload(bool Success, string Message);
