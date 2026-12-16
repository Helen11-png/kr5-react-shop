import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Skeleton from '@mui/material/Skeleton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import ProductImage from '../components/ProductImage';
import PriceBlock from '../components/PriceBlock';
import ProductList from '../components/ProductList';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { getProductById } from '../api/productsApi';
import { useProducts } from '../context/ProductsContext';
import { useShop } from '../context/ShopContext';
import { useNotice } from '../context/NoticeContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getCategoryName, getStatusText } from '../utils/productUtils';

export default function ProductPage() {
  const { productId } = useParams();                      // параметр маршрута /catalog/:productId
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  const { products } = useProducts();
  const { favorites, toggleFavorite, addToCart } = useShop();
  const { notify } = useNotice();

  // Загрузка одного товара через API-слой. Эффект выполняется при смене productId.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setProduct(null);

    getProductById(productId, { signal: controller.signal })
      .then((data) => setProduct(data))
      .catch((err) => {
        if (err.name !== 'AbortError') setError('Не удалось загрузить курс. Попробуйте ещё раз.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [productId, attempt]);

  useDocumentTitle(product ? product.title : loading ? 'Загрузка…' : 'Курс не найден');

  if (loading) {
    return (
      <Box role="status" aria-label="Загрузка курса" sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto' }} />
        <Box>
          <Skeleton sx={{ fontSize: '2.5rem' }} width="60%" />
          <Skeleton height={120} />
          <Skeleton width="40%" />
        </Box>
      </Box>
    );
  }

  if (error) return <ErrorMessage text={error} onRetry={() => setAttempt((value) => value + 1)} />;

  if (!product) {
    return (
      <EmptyState title="Товар не найден" text={`Курса с номером «${productId}» нет в каталоге.`}>
        <Button component={RouterLink} to="/catalog" variant="contained">Вернуться в каталог</Button>
      </EmptyState>
    );
  }

  const isFavorite = favorites.includes(product.id);
  const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const rows = [
    ['Предмет', product.title],
    ['Категория', getCategoryName(product.category)],
    ['Формат', 'Онлайн, индивидуально'],
    ['Уровень', product.level],
    ['Длительность занятия', '60 минут'],
    ['Рейтинг', `★ ${product.rating.toFixed(1)}`],
    ['Наличие мест', getStatusText(product)]
  ];

  return (
    <>
      <Breadcrumbs aria-label="Хлебные крошки" sx={{ mb: 2 }}>
        <Link component={RouterLink} to="/" color="inherit">Главная</Link>
        <Link component={RouterLink} to="/catalog" color="inherit">Каталог</Link>
        <Typography color="text.primary" aria-current="page">{product.title}</Typography>
      </Breadcrumbs>

      <Box component="section" sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1.2fr)' }, alignItems: 'start' }}>
        <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden' }}>
          <ProductImage product={product} sizes="(min-width: 900px) 40vw, 100vw" loading="eager" />
          <Chip label={product.isAvailable ? 'Идёт набор' : 'Набор закрыт'} color={product.isAvailable ? 'primary' : 'default'} sx={{ position: 'absolute', top: 8, left: 8 }} />
        </Box>

        <Box>
          <Typography variant="h1" gutterBottom>{product.title}</Typography>
          <Typography sx={{ mb: 2 }}>{product.fullDescription || product.description}</Typography>

          <TableContainer role="region" aria-label="Характеристики курса" tabIndex={0} sx={{ mb: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Table size="small">
              <TableBody>
                {rows.map(([name, value]) => (
                  <TableRow key={name}>
                    <TableCell component="th" scope="row" sx={{ fontWeight: 700 }}>{name}</TableCell>
                    <TableCell>{value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ mb: 2 }}><PriceBlock product={product} large /></Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Button variant="contained" disabled={!product.isAvailable} onClick={() => { addToCart(product.id); notify(`«${product.title}» добавлен в корзину`); }}>
              {product.isAvailable ? 'В корзину' : 'Нет мест'}
            </Button>
            <Button variant="outlined" aria-pressed={isFavorite} onClick={() => { toggleFavorite(product.id); notify(isFavorite ? 'Удалено из избранного' : 'Добавлено в избранное'); }}>
              {isFavorite ? '♥ В избранном' : '♡ В избранное'}
            </Button>
            <Button component={RouterLink} to={`/order?course=${product.id}`} variant="outlined">Оставить заявку</Button>
            <Button component={RouterLink} to="/catalog" color="inherit">← Назад в каталог</Button>
          </Box>
        </Box>
      </Box>

      {similar.length > 0 && (
        <Box component="section" sx={{ mt: 5 }}>
          <Typography variant="h2" gutterBottom>Похожие курсы</Typography>
          <ProductList products={similar} />
        </Box>
      )}
    </>
  );
}
