using System.ComponentModel.DataAnnotations;

namespace RecipeDiscoveryPlatform.DTOs;

public sealed class AddFavoriteRequest
{
    [Required]
    public string RecipeId { get; init; } = "";
}
