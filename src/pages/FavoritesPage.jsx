import { Link as RouterLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ProductList from '../components/ProductList';
import LoadingGrid from '../components/LoadingGrid';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useProducts } from '../context/ProductsContext';
import { useShop } from '../context/ShopContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function FavoritesPage() {
  useDocumentTitle('Избранное');
  const { products, loading, error, reload } = useProducts();
  const { favorites } = useShop();
  const items = products.filter((product) => favorites.includes(product.id));

  return (
    <>
      <Typography variant="h1" gutterBottom>Избранное</Typography>
      {loading && <LoadingGrid count={3} />}
      {error && <ErrorMessage text={error} onRetry={reload} />}
      {!loading && !error && (items.length === 0 ? (
        <EmptyState title="В избранном пока пусто" text="Нажмите ♡ на карточке курса, чтобы сохранить его здесь.">
          <Button component={RouterLink} to="/catalog" variant="contained">Перейти в каталог</Button>
        </EmptyState>
      ) : (
        <ProductList products={items} />
      ))}
    </>
  );
}
