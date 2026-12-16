import { Link as RouterLink } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ProductImage from './ProductImage';
import PriceBlock from './PriceBlock';
import { useShop } from '../context/ShopContext';
import { useNotice } from '../context/NoticeContext';
import { getCategoryName } from '../utils/productUtils';

const CARD_SIZES = '(min-width: 1200px) 280px, (min-width: 900px) 30vw, (min-width: 600px) 45vw, 100vw';

// Карточка товара. Все данные приходят через props, состояние корзины — из контекста.
export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart } = useShop();
  const { notify } = useNotice();
  const isFavorite = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product.id);
    notify(`«${product.title}» добавлен в корзину`);
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
    notify(isFavorite ? 'Удалено из избранного' : 'Добавлено в избранное');
  };

  return (
    <Card component="article" variant="outlined" sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ position: 'relative' }}>
        <ProductImage product={product} sizes={CARD_SIZES} />
        <Box sx={{ position: 'absolute', top: 8, left: 8, display: 'flex', flexWrap: 'wrap', gap: 0.5, maxWidth: 'calc(100% - 64px)' }}>
          {product.discountPercent > 0 && <Chip size="small" color="secondary" label={`−${product.discountPercent}%`} />}
          {product.isNew && <Chip size="small" color="primary" label="Новинка" />}
          {product.isPopular && <Chip size="small" color="primary" label="Популярное" />}
          {!product.isAvailable && <Chip size="small" label="Нет мест" sx={{ bgcolor: '#1B2420', color: '#FFF5DC' }} />}
        </Box>
        <IconButton
          onClick={handleFavorite}
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Убрать из избранного' : 'В избранное'}: ${product.title}`}
          sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(27,36,32,0.85)', color: isFavorite ? '#FFD166' : '#FFF5DC', fontSize: '1.4rem', '&:hover': { bgcolor: '#1B2420' } }}
        >
          {isFavorite ? '♥' : '♡'}
        </IconButton>
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Typography variant="h3" component="h3">
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {getCategoryName(product.category)} · ★ {product.rating.toFixed(1)}
        </Typography>
        <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
          {product.description}
        </Typography>
        <Box sx={{ mt: 'auto', pt: 1 }}>
          <PriceBlock product={product} />
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, gap: 1, flexWrap: 'wrap' }}>
        <Button component={RouterLink} to={`/catalog/${product.id}`} variant="outlined" sx={{ flex: '1 1 8rem' }} aria-label={`Подробнее о курсе ${product.title}`}>
          Подробнее
        </Button>
        <Button
          variant="contained"
          onClick={handleAdd}
          disabled={!product.isAvailable}
          sx={{ flex: '1 1 8rem', ml: '0 !important' }}
          aria-label={product.isAvailable ? `Добавить в корзину: ${product.title}` : undefined}
        >
          {product.isAvailable ? 'В корзину' : 'Нет мест'}
        </Button>
      </CardActions>
    </Card>
  );
}
