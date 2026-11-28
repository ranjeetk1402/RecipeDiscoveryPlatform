using System.Net;
using System.Net.Http.Json;
using RecipeDiscoveryPlatform.Models;

namespace RecipeDiscoveryPlatform.ExternalServices;

public sealed class MealDbClient(HttpClient httpClient)
{
    public async Task<IReadOnlyList<Recipe>> SearchByNameAsync(string name, CancellationToken ct = default)
    {
        var response = await GetAsync($"search.php?s={Uri.EscapeDataString(name)}", ct);
        return Map(response?.Meals);
    }

    public async Task<IReadOnlyList<Recipe>> SearchByFirstLetterAsync(char letter, CancellationToken ct = default)
    {
        var response = await GetAsync($"search.php?f={char.ToLowerInvariant(letter)}", ct);
        return Map(response?.Meals);
    }

    public async Task<IReadOnlyList<Recipe>> FilterByAreaAsync(string area, CancellationToken ct = default)
    {
        var response = await GetAsync($"filter.php?a={Uri.EscapeDataString(area)}", ct);
        return await HydrateAsync(response?.Meals, ct);
    }

    public async Task<IReadOnlyList<Recipe>> FilterByIngredientAsync(string ingredient, CancellationToken ct = default)
    {
        var response = await GetAsync($"filter.php?i={Uri.EscapeDataString(ingredient)}", ct);
        return await HydrateAsync(response?.Meals, ct);
    }

    public async Task<Recipe?> GetByIdAsync(string id, CancellationToken ct = default)
    {
        var response = await GetAsync($"lookup.php?i={Uri.EscapeDataString(id)}", ct);
        return Map(response?.Meals).FirstOrDefault();
    }

    private async Task<IReadOnlyList<Recipe>> HydrateAsync(List<MealDbMeal>? meals, CancellationToken ct)
    {
        if (meals is null || meals.Count == 0) return [];
        var tasks = meals.Where(m => !string.IsNullOrWhiteSpace(m.Id))
            .Select(m => GetByIdAsync(m.Id!, ct));
        var recipes = await Task.WhenAll(tasks);
        return recipes.Where(r => r is not null).Cast<Recipe>().ToList();
    }

    private async Task<MealDbResponse?> GetAsync(string relativeUrl, CancellationToken ct)
    {
        using var response = await httpClient.GetAsync(relativeUrl, ct);
        if (response.StatusCode == HttpStatusCode.NotFound) return null;
        response.EnsureSuccessStatusCode();
        return await response.Content.ReadFromJsonAsync<MealDbResponse>(cancellationToken: ct);
    }

    private static IReadOnlyList<Recipe> Map(List<MealDbMeal>? meals)
    {
        if (meals is null) return [];
        return meals.Where(m => !string.IsNullOrWhiteSpace(m.Id)).Select(m => new Recipe
        {
            Id = m.Id!,
            Name = m.Name ?? "",
            Description = m.Instructions ?? "",
            Cuisine = m.Area ?? "",
            ImageUrl = m.ImageUrl,
            Ingredients = m.GetIngredientPairs()
                .Where(x => !string.IsNullOrWhiteSpace(x.Name))
                .Select(x => new Ingredient(x.Name!.Trim(), x.Measure?.Trim() ?? ""))
                .ToList(),
            PreparationTimeMinutes = null,
            DifficultyLevel = null
        }).ToList();
    }
}
