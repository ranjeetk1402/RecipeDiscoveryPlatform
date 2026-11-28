using System.Collections.Concurrent;

namespace RecipeDiscoveryPlatform.Repositories;

public sealed class InMemoryFavoriteRepository : IFavoriteRepository
{
    private readonly ConcurrentDictionary<string, HashSet<string>> _favorites = new();

    public IReadOnlyCollection<string> GetFavoriteIds(string userId)
    {
        if (!_favorites.TryGetValue(userId, out var set)) return [];
        lock (set) return set.ToArray();
    }

    public bool Add(string userId, string recipeId)
    {
        var set = _favorites.GetOrAdd(userId, _ => new HashSet<string>(StringComparer.OrdinalIgnoreCase));
        lock (set) return set.Add(recipeId);
    }
}
