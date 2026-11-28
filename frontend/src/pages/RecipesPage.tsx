import { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Grid, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { useNavigate } from 'react-router-dom';
import { getRecipes } from '../api';
import RecipeCard from '../components/RecipeCard';
import type { Recipe } from '../types';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [cuisine, setCuisine] = useState('');
  const [ingredient, setIngredient] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function loadRecipes() {
    setLoading(true); setError('');
    try { setRecipes(await getRecipes({ cuisine, ingredient })); }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to load recipes.'); }
    finally { setLoading(false); }
  }

  useEffect(() => { void loadRecipes(); }, []);

  return (
    <Stack spacing={3}>
      <Box sx={{ p: { xs: 3, md: 5 }, borderRadius: 5, color: 'white',
        background: 'linear-gradient(120deg, #303f9f 0%, #6677e8 58%, #f0a16e 130%)' }}>
        <Typography variant="overline" sx={{ opacity: .85, letterSpacing: '.18em' }}>FIND YOUR NEXT FAVOURITE</Typography>
        <Typography variant="h4" sx={{ mt: 1, maxWidth: 650 }}>Good food starts with a little inspiration.</Typography>
        <Typography sx={{ mt: 1, opacity: .9 }}>Explore recipes from around the world, one delicious idea at a time.</Typography>
      </Box>
      <Box>
        <Typography variant="h5" sx={{ mb: 2 }}>Explore recipes</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField fullWidth label="Cuisine (e.g. Italian)" value={cuisine}
            onChange={e => setCuisine(e.target.value)} onKeyDown={e => e.key === 'Enter' && void loadRecipes()} />
          <TextField fullWidth label="Ingredient (e.g. chicken)" value={ingredient}
            onChange={e => setIngredient(e.target.value)} onKeyDown={e => e.key === 'Enter' && void loadRecipes()}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment> }} />
          <Button variant="contained" onClick={() => void loadRecipes()} sx={{ px: 4, minWidth: 120 }}>Search</Button>
        </Stack>
      </Box>
      {error && <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => void loadRecipes()}>Retry</Button>}>{error}</Alert>}
      {loading ? <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box> :
        recipes.length === 0 ? <Alert severity="info">No recipes found. Try another cuisine or ingredient.</Alert> :
        <>
          <Typography color="text.secondary">{recipes.length} recipes found</Typography>
          <Grid container spacing={2.5}>
            {recipes.map(recipe => <Grid item xs={12} sm={6} md={4} key={recipe.id}>
              <RecipeCard recipe={recipe} onClick={() => navigate(`/recipes/${recipe.id}`)} />
            </Grid>)}
          </Grid>
        </>}
    </Stack>
  );
}
