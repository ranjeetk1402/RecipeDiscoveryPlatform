using Microsoft.AspNetCore.Mvc;
using RecipeDiscoveryPlatform.DTOs;
using RecipeDiscoveryPlatform.Services.Interfaces;

namespace RecipeDiscoveryPlatform.Controllers;

[ApiController]
[Route("users/{userId}/favorites")]
public sealed class UsersController(IUserService userService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> AddFavorite(string userId, [FromBody] AddFavoriteRequest request, CancellationToken ct)
    {
        try
        {
            var added = await userService.AddFavoriteAsync(userId, request.RecipeId, ct);
            if (!added)
                return Conflict(new { message = "Recipe does not exist or is already in favorites." });

            return CreatedAtAction(nameof(GetFavorites), new { userId }, new
            {
                userId,
                recipeId = request.RecipeId,
                message = "Recipe added to favorites."
            });
        }
        catch (HttpRequestException)
        {
            return StatusCode(StatusCodes.Status502BadGateway,
                new { message = "The recipe provider is currently unavailable." });
        }
    }

    [HttpGet]
    public async Task<IActionResult> GetFavorites(string userId, CancellationToken ct)
    {
        try
        {
            return Ok(await userService.GetFavoritesAsync(userId, ct));
        }
        catch (HttpRequestException)
        {
            return StatusCode(StatusCodes.Status502BadGateway,
                new { message = "The recipe provider is currently unavailable." });
        }
    }
}
