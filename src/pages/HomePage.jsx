import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ProductList from '../components/ProductList';
import LoadingGrid from '../components/LoadingGrid';
import ErrorMessage from '../components/ErrorMessage';
import { useProducts } from '../context/ProductsContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES } from '../utils/productUtils';

const ADVANTAGES = ['Опытные кураторы и репетиторы', 'Обратная связь 24/7', 'Сертификаты при прохождении курса', 'Подготовка к экзаменам', 'Повышение квалификации'];

export default function HomePage() {
  useDocumentTitle('');
  const { products, loading, error, reload } = useProducts();
  const popular = products.filter((product) => product.isPopular);
  const base = import.meta.env.BASE_URL;

  return (
    <>
      <Box component="section" sx={{ display: 'grid', gap: 3, alignItems: 'center', p: { xs: 2, md: 4 }, mb: 4, borderRadius: 2, bgcolor: 'background.paper', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' } }}>
        <Box>
          <Typography variant="h1" gutterBottom>Каталог курсов</Typography>
          <Typography sx={{ mb: 3 }}>
            Выберите курсы для подготовки к экзаменам или для саморазвития. Опытные кураторы помогут вам разобраться в теме!
          </Typography>
          <Button component={RouterLink} to="/catalog" variant="contained" size="large">Перейти к выбору курса</Button>
        </Box>
        <picture>
          <source media="(min-width: 900px)" type="image/webp" srcSet={`${base}images/hero-desktop.webp`} />
          <source media="(min-width: 900px)" srcSet={`${base}images/hero-desktop.jpg`} />
          <source media="(min-width: 600px)" type="image/webp" srcSet={`${base}images/hero-tablet.webp`} />
          <source media="(min-width: 600px)" srcSet={`${base}images/hero-tablet.jpg`} />
          <source type="image/webp" srcSet={`${base}images/hero-mobile.webp`} />
          <img src={`${base}images/hero-mobile.jpg`} alt="Кот на фоне доски с математическими формулами" width="480" height="270" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 8 }} />
        </picture>
      </Box>

      <Box component="section" sx={{ mb: 4 }}>
        <Typography variant="h2" gutterBottom>Категории</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {Object.entries(CATEGORIES).map(([key, name]) => (
            <Chip key={key} component={RouterLink} to={`/category/${key}`} label={name} clickable color="primary" variant="outlined" sx={{ minHeight: 44, fontSize: '1rem' }} />
          ))}
        </Box>
      </Box>

      <Box component="section" sx={{ mb: 4 }}>
        <Typography variant="h2" gutterBottom>Преимущества SuperTutor</Typography>
        <Box component="ul" sx={{ display: 'grid', gap: 1, p: 0, m: 0, listStyle: 'none', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))' }}>
          {ADVANTAGES.map((text) => (
            <Box component="li" key={text} sx={{ p: 2, borderRadius: 2, border: 1, borderColor: 'divider' }}>{text}</Box>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="popular-title">
        <Typography id="popular-title" variant="h2" gutterBottom>Популярные курсы</Typography>
        {loading && <LoadingGrid count={3} />}
        {error && <ErrorMessage text={error} onRetry={reload} />}
        {!loading && !error && <ProductList products={popular} />}
        <Button component={RouterLink} to="/catalog" variant="outlined" sx={{ mt: 3 }}>Весь каталог</Button>
      </Box>
    </>
  );
}
