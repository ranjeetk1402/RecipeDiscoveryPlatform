import { Card, CardActionArea, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import type { Recipe } from '../types';

export default function RecipeCard({ recipe, onClick }: { recipe: Recipe; onClick: () => void }) {
  return (
    <Card sx={{ height: '100%', overflow: 'hidden', transition: 'transform .2s, box-shadow .2s',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}>
      <CardActionArea onClick={onClick} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        <CardMedia component="img" height="190" image={recipe.imageUrl || 'https://placehold.co/640x420?text=Recipe'}
          alt={recipe.name} sx={{ objectFit: 'cover' }} />
        <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.2 }}>
            <Chip size="small" icon={<RestaurantRoundedIcon />} label={recipe.cuisine || 'Cuisine unavailable'}
              sx={{ bgcolor: '#eef0ff', color: '#4658c7', maxWidth: '100%' }} />
          </Stack>
          <Typography variant="h6" fontWeight={800} lineHeight={1.25} sx={{ mb: 1 }}>{recipe.name}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {recipe.description || 'Discover the ingredients and preparation details for this recipe.'}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
