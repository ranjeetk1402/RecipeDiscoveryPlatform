import { useMutation, useQuery } from '@apollo/client';
import { Alert, Box, Button, Chip, CircularProgress, Divider, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import { useNavigate, useParams } from 'react-router-dom';
import { ADD_FAVORITE, RECIPE_DETAILS } from '../graphql/operations';
import { USER_ID } from '../api';
import type { Recipe } from '../types';

export default function RecipeDetailsPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useQuery<{ recipeById: Recipe | null }>(RECIPE_DETAILS, { variables: { id } });
  const [addFavorite, mutation] = useMutation(ADD_FAVORITE);
  const recipe = data?.recipeById;

  async function handleFavorite() {
    await addFavorite({ variables: { userId: USER_ID, recipeId: id } });
  }

  if (loading) return <Box display="flex" justifyContent="center" py={10}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error.message}</Alert>;
  if (!recipe) return <Alert severity="warning">Recipe not found.</Alert>;

  return (
    <Stack spacing={3}>
      <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => navigate(-1)} sx={{ alignSelf: 'flex-start' }}>Back to recipes</Button>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr .95fr' }, gap: 4, alignItems: 'start' }}>
        <Box component="img" src={recipe.imageUrl || 'https://placehold.co/900x700?text=Recipe'} alt={recipe.name}
          sx={{ width: '100%', maxHeight: 500, objectFit: 'cover', borderRadius: 4 }} />
        <Stack spacing={2}>
          <Chip label={recipe.cuisine || 'Cuisine unavailable'} color="primary" sx={{ alignSelf: 'flex-start' }} />
          <Typography variant="h4">{recipe.name}</Typography>
          <Typography color="text.secondary" sx={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>
            {recipe.description || 'No description is available for this recipe.'}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip variant="outlined" label={`Prep: ${recipe.preparationTimeMinutes ? `${recipe.preparationTimeMinutes} min` : 'Not provided'}`} />
            <Chip variant="outlined" label={`Difficulty: ${recipe.difficultyLevel || 'Not provided'}`} />
          </Stack>
          <Button variant="contained" startIcon={<FavoriteRoundedIcon />} disabled={mutation.loading}
            onClick={() => void handleFavorite()}>{mutation.loading ? 'Saving…' : 'Add to favorites'}</Button>
          {mutation.error && <Alert severity="error">{mutation.error.message}</Alert>}
          {mutation.data?.addFavorite && <Alert severity={mutation.data.addFavorite.success ? 'success' : 'info'}>{mutation.data.addFavorite.message}</Alert>}
        </Stack>
      </Box>
      <Divider />
      <Box>
        <Typography variant="h5" sx={{ mb: 1 }}>Ingredients</Typography>
        <List sx={{ bgcolor: 'background.paper', borderRadius: 3 }}>
          {recipe.ingredients.map((item, index) => <ListItem divider={index !== recipe.ingredients.length - 1} key={`${item.name}-${index}`}>
            <ListItemText primary={item.name} secondary={item.measure || 'Measure not specified'} />
          </ListItem>)}
          {recipe.ingredients.length === 0 && <ListItem><ListItemText primary="No ingredients listed." /></ListItem>}
        </List>
      </Box>
    </Stack>
  );
}
