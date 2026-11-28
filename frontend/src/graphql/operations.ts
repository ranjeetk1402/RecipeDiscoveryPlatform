import { gql } from '@apollo/client';

export const RECIPE_DETAILS = gql`
  query RecipeById($id: String!) {
    recipeById(id: $id) {
      id
      name
      description
      cuisine
      preparationTimeMinutes
      difficultyLevel
      imageUrl
      ingredients { name measure }
    }
  }
`;

export const FAVORITE_RECIPES = gql`
  query FavoriteRecipes($userId: String!) {
    favoriteRecipes(userId: $userId) {
      id
      name
      description
      cuisine
      preparationTimeMinutes
      difficultyLevel
      imageUrl
      ingredients { name measure }
    }
  }
`;

export const ADD_FAVORITE = gql`
  mutation AddFavorite($userId: String!, $recipeId: String!) {
    addFavorite(userId: $userId, recipeId: $recipeId) {
      success
      message
    }
  }
`;
