import Box from '@mui/material/Box';
import ProductCard from './ProductCard';

// Сетка карточек: список товаров превращается в список компонентов через map().
// key нужен React, чтобы при изменении списка обновлять только изменившиеся карточки.
export default function ProductList({ products }) {
  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' } }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Box>
  );
}
