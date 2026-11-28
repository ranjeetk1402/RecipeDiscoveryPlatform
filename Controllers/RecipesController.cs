using Microsoft.AspNetCore.Mvc;
using RecipeDiscoveryPlatform.Services.Interfaces;

namespace RecipeDiscoveryPlatform.Controllers;

[ApiController]
[Route("recipes")]
public sealed class RecipesController(IRecipeService recipeService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetRecipes(
        [FromQuery] string? cuisine,
        [FromQuery] string? ingredient,
        [FromQuery] string? search,
        [FromQuery] char? firstLetter,
        CancellationToken ct)
    {
        try
        {
            var recipes = await recipeService.GetRecipesAsync(cuisine, ingredient, search, firstLetter, ct);
            return Ok(recipes);
        }
        catch (HttpRequestException)
        {
            return StatusCode(StatusCodes.Status502BadGateway,
                new { message = "The recipe provider is currently unavailable." });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetRecipe(string id, CancellationToken ct)
    {
        try
        {
            var recipe = await recipeService.GetRecipeByIdAsync(id, ct);
            return recipe is null ? NotFound(new { message = $"Recipe '{id}' was not found." }) : Ok(recipe);
        }
        catch (HttpRequestException)
        {
            return StatusCode(StatusCodes.Status502BadGateway,
                new { message = "The recipe provider is currently unavailable." });
        }
    }
}
