using RecipeDiscoveryPlatform.ExternalServices;
using RecipeDiscoveryPlatform.GraphQL;
using RecipeDiscoveryPlatform.Repositories;
using RecipeDiscoveryPlatform.Services;
using RecipeDiscoveryPlatform.Services.Interfaces;

var builder = WebApplication.CreateBuilder(args);
var myAllowSpecificOrigins = "_myAllowSpecificOrigins";
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: myAllowSpecificOrigins,
        policy =>
        {
            policy.WithOrigins("http://localhost:5173/")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

builder.Services.AddHttpClient<MealDbClient>(client =>
{
    client.BaseAddress = new Uri(builder.Configuration["MealDb:BaseUrl"]
        ?? "https://www.themealdb.com/api/json/v1/1/");
    client.Timeout = TimeSpan.FromSeconds(20);
});

builder.Services.AddSingleton<IFavoriteRepository, InMemoryFavoriteRepository>();
builder.Services.AddScoped<IRecipeService, RecipeService>();
builder.Services.AddScoped<IUserService, UserService>();

builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseCors(myAllowSpecificOrigins);
app.UseHttpsRedirection();
app.MapControllers();
app.MapGraphQL("/graphql");

app.Run();

public partial class Program { }
