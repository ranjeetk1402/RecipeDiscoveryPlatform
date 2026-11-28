# Recipe Discovery Platform

A .NET 8 ASP.NET Core application exposing the same recipe/favorites functionality through REST and GraphQL (HotChocolate), using TheMealDB as the recipe provider.

## Prerequisites
- .NET 8 SDK
- Internet access for TheMealDB

## Run
```bash
dotnet restore
dotnet run
```

The application prints its local HTTP/HTTPS addresses. In Development:
- Swagger: `/swagger`
- GraphQL: `/graphql`

## REST examples

List recipes beginning with A (the free provider's bounded default listing):
```http
GET /recipes
```

List by cuisine/area:
```http
GET /recipes?cuisine=Italian
```

Filter by ingredient:
```http
GET /recipes?ingredient=chicken
```

Search by recipe name:
```http
GET /recipes?search=Arrabiata
```

Choose the first letter for a different bounded listing:
```http
GET /recipes?firstLetter=b
```

Get one:
```http
GET /recipes/52772
```

Add a favorite:
```http
POST /users/user-1/favorites
Content-Type: application/json

{ "recipeId": "52772" }
```

Get favorites:
```http
GET /users/user-1/favorites
```

## GraphQL examples

```graphql
query {
  recipes(cuisine: "Italian", ingredient: "tomato") {
    id
    name
    cuisine
    ingredients {
      name
      measure
    }
  }
}
```

```graphql
query {
  recipeById(id: "52772") {
    id
    name
    description
    ingredients { name measure }
  }
}
```

```graphql
mutation {
  addFavorite(userId: "user-1", recipeId: "52772") {
    success
    message
  }
}
```

```graphql
query {
  favoriteRecipes(userId: "user-1") {
    id
    name
    cuisine
  }
}
```

## Design notes and limitations
- REST controllers and GraphQL resolvers both call the same service interfaces. Business logic is not duplicated.
- `MealDbClient` is an HTTP integration boundary and maps TheMealDB DTOs to application models.
- TheMealDB calls its cuisine field `strArea`; this application exposes it as `Cuisine`.
- The free TheMealDB payload does not provide preparation time or difficulty. These fields are nullable and are not fabricated.
- The free API's `search.php?f=` endpoint lists meals by first letter. Since the free API does not provide a general unfiltered list endpoint, `GET /recipes` defaults to first letter `a`; use `firstLetter` to select another letter.
- Favorites are stored in memory. They reset when the application restarts. Replace `IFavoriteRepository` with a database-backed implementation for production.
- The API key `1` is the public test key used in TheMealDB's documented free API URL.

## Suggested next improvements
1. Add EF Core + SQL Server persistence for users/favorites.
2. Add pagination and sorting over the provider result set.
3. Add caching and request throttling around TheMealDB.
4. Add xUnit tests for controllers and GraphQL.
5. Add authentication/authorization before exposing user favorites in production.
