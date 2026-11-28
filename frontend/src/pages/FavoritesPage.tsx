import { useQuery } from '@apollo/client';
import { Alert, Box, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { FAVORITE_RECIPES } from '../graphql/operations';
import { USER_ID } from '../api';
import RecipeCard from '../components/RecipeCard';
import type { Recipe } from '../types';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const { data, loading, error } = useQuery<{ favoriteRecipes: Recipe[] }>(FAVORITE_RECIPES, {
    variables: { userId: USER_ID }, fetchPolicy: 'network-only'
  });

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">Your favorites</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>Recipes you have saved for later.</Typography>
      </Box>
      {loading && <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box>}
      {error && <Alert severity="error">{error.message}</Alert>}
      {!loading && !error && (data?.favoriteRecipes?.length ?? 0) === 0 &&
        <Alert severity="info">You haven't saved any recipes yet. Explore recipes and tap “Add to favorites”.</Alert>}
      <Grid container spacing={2.5}>
        {data?.favoriteRecipes?.map(recipe => <Grid item xs={12} sm={6} md={4} key={recipe.id}>
          <RecipeCard recipe={recipe} onClick={() => navigate(`/recipes/${recipe.id}`)} />
        </Grid>)}
      </Grid>
    </Stack>
  );
}
