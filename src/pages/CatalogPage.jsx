import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Pagination from '@mui/material/Pagination';
import Typography from '@mui/material/Typography';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import LoadingGrid from '../components/LoadingGrid';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import NotFoundPage from './NotFoundPage';
import { useProducts } from '../context/ProductsContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES, calculateAveragePrice, formatPrice, getPageCount, getVisibleProducts, paginate } from '../utils/productUtils';

const INITIAL_FILTERS = { query: '', category: 'all', sort: 'default', onlyAvailable: false };

// Один компонент для двух маршрутов: /catalog и /category/:categoryId.
export default function CatalogPage() {
  const { categoryId } = useParams();
  const isKnownCategory = categoryId === undefined || Boolean(CATEGORIES[categoryId]);

  if (!isKnownCategory) {
    return <NotFoundPage text="Такой категории нет." />;
  }
  // key заставляет React создать компонент заново при смене категории — фильтры сбросятся.
  return <CatalogContent key={categoryId || 'all'} categoryId={categoryId} />;
}

function CatalogContent({ categoryId }) {
  const { products, loading, error, reload } = useProducts();
  const [filters, setFilters] = useState({ ...INITIAL_FILTERS, category: categoryId || 'all' });
  const [page, setPage] = useState(1);

  const title = categoryId ? CATEGORIES[categoryId] : 'Каталог курсов';
  useDocumentTitle(title);

  const handleChange = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);                     // после изменения фильтров всегда возвращаемся на первую страницу
  };
  const handleReset = () => {
    setFilters({ ...INITIAL_FILTERS, category: categoryId || 'all' });
    setPage(1);
  };

  // useMemo: список пересчитывается только когда изменились данные или фильтры.
  const visible = useMemo(() => getVisibleProducts(products, filters), [products, filters]);
  const pageCount = getPageCount(visible.length);
  const currentPage = Math.min(page, pageCount);
  const pageItems = paginate(visible, currentPage);

  return (
    <>
      <Typography variant="h1" gutterBottom>{title}</Typography>
      <Typography sx={{ mb: 3 }}>
        Найдите нужный курс поиском, отфильтруйте по категории или отсортируйте по цене, названию и рейтингу.
      </Typography>

      <CatalogControls filters={filters} onChange={handleChange} onReset={handleReset} hideCategory={Boolean(categoryId)} />

      {loading && <LoadingGrid />}
      {error && <ErrorMessage text={error} onRetry={reload} />}

      {!loading && !error && (
        <>
          <Typography aria-live="polite" sx={{ fontWeight: 700 }}>
            Найдено курсов: {visible.length} из {products.filter((p) => !categoryId || p.category === categoryId).length}
          </Typography>
          {visible.length > 0 && (
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Средняя цена со скидкой: {formatPrice(calculateAveragePrice(visible))}
            </Typography>
          )}

          {visible.length === 0 ? (
            <EmptyState title="Ничего не найдено" text="Попробуйте изменить запрос или сбросить фильтры.">
              <Button variant="contained" onClick={handleReset}>Сбросить фильтры</Button>
            </EmptyState>
          ) : (
            <>
              <ProductList products={pageItems} />
              {pageCount > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                  <Pagination count={pageCount} page={currentPage} onChange={(event, value) => setPage(value)} color="primary" aria-label="Страницы каталога" />
                </Box>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
