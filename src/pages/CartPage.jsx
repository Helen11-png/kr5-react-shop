import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import ProductImage from '../components/ProductImage';
import QuantityControl from '../components/QuantityControl';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import LoadingGrid from '../components/LoadingGrid';
import { PROMO_CODES, calculateTotals, getCartLines } from '../utils/cartUtils';
import { formatPrice, getFinalPrice } from '../utils/productUtils';
import { useProducts } from '../context/ProductsContext';
import { useShop } from '../context/ShopContext';
import { useNotice } from '../context/NoticeContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function CartPage() {
  useDocumentTitle('Корзина');
  const { products, loading, error, reload } = useProducts();
  const { cart, promoCode, changeQuantity, removeFromCart, clearCart, applyPromo } = useShop();
  const { notify } = useNotice();
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoResult, setPromoResult] = useState(promoCode ? { ok: true, text: `Промокод применён: ${PROMO_CODES[promoCode].label}` } : null);

  // Вычисляемые значения не хранятся в состоянии, а считаются из cart и products.
  const lines = useMemo(() => getCartLines(cart, products), [cart, products]);
  const totals = useMemo(() => calculateTotals(lines, promoCode), [lines, promoCode]);

  if (loading) return <LoadingGrid count={2} />;
  if (error) return <ErrorMessage text={error} onRetry={reload} />;

  if (lines.length === 0) {
    return (
      <>
        <Typography variant="h1" gutterBottom>Корзина</Typography>
        <EmptyState title="Корзина пуста" text="Добавьте курсы из каталога.">
          <Button component={RouterLink} to="/catalog" variant="contained">Перейти в каталог</Button>
        </EmptyState>
      </>
    );
  }

  const handlePromo = (event) => {
    event.preventDefault();
    setPromoResult(applyPromo(promoInput));
  };

  return (
    <>
      <Typography variant="h1" gutterBottom>Корзина</Typography>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
        <Box component="section" aria-labelledby="cart-list-title">
          <Typography id="cart-list-title" variant="h2" gutterBottom>Выбранные курсы</Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2 }}>
            {lines.map(({ product, quantity }) => (
              <Paper key={product.id} component="li" variant="outlined" sx={{ p: 2, display: 'grid', gap: 2, alignItems: 'center', gridTemplateColumns: { xs: '80px minmax(0, 1fr)', sm: '96px minmax(0, 1fr) auto' } }}>
                <Box sx={{ width: { xs: 80, sm: 96 } }}>
                  <ProductImage product={product} sizes="96px" style={{ borderRadius: 6, aspectRatio: '1 / 1' }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Link component={RouterLink} to={`/catalog/${product.id}`} sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{product.title}</Link>
                  <Typography variant="body2">{formatPrice(getFinalPrice(product))} за академ. час</Typography>
                  <Typography sx={{ fontWeight: 700 }}>Сумма: {formatPrice(getFinalPrice(product) * quantity)}</Typography>
                </Box>
                <Box sx={{ gridColumn: { xs: '1 / -1', sm: 'auto' }, display: 'flex', flexDirection: { xs: 'row', sm: 'column' }, alignItems: { xs: 'center', sm: 'flex-end' }, justifyContent: 'space-between', gap: 1 }}>
                  <QuantityControl title={product.title} quantity={quantity} onDecrease={() => changeQuantity(product.id, -1)} onIncrease={() => changeQuantity(product.id, 1)} />
                  <Button variant="outlined" onClick={() => { removeFromCart(product.id); notify('Курс удалён из корзины'); }} aria-label={`Удалить из корзины: ${product.title}`}>Удалить</Button>
                </Box>
              </Paper>
            ))}
          </Box>
          <Button variant="outlined" sx={{ mt: 2 }} onClick={() => { clearCart(); setPromoInput(''); setPromoResult(null); notify('Корзина очищена'); }}>Очистить корзину</Button>
        </Box>

        <Paper component="aside" variant="outlined" aria-labelledby="summary-title" sx={{ p: 2, position: { md: 'sticky' }, top: { md: 88 } }}>
          <Typography id="summary-title" variant="h2" gutterBottom>Итого</Typography>
          <Box component="dl" sx={{ m: 0, mb: 2 }}>
            {[
              ['Позиций', String(lines.length)],
              ['Сумма без скидок', formatPrice(totals.base)],
              ['Скидки на курсы', `−${formatPrice(totals.courseDiscount)}`],
              [`Промокод${promoCode ? ' ' + promoCode : ''}`, `−${formatPrice(totals.promoDiscount)}`]
            ].map(([name, value]) => (
              <Box key={name} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.5 }}>
                <dt>{name}</dt>
                <dd style={{ margin: 0 }}>{value}</dd>
              </Box>
            ))}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 1, pt: 1, borderTop: 1, borderColor: 'divider', fontSize: '1.25rem', fontWeight: 700 }}>
              <dt>Итого</dt>
              <dd style={{ margin: 0 }} data-testid="cart-total">{formatPrice(totals.total)}</dd>
            </Box>
          </Box>

          <Box component="form" onSubmit={handlePromo} noValidate sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField label="Промокод" value={promoInput} onChange={(event) => setPromoInput(event.target.value)} placeholder="SUPER10" fullWidth autoComplete="off" />
              <Button type="submit" variant="contained">Применить</Button>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Попробуйте SUPER10 (−10%) или FRIEND500 (−500 ₽).</Typography>
            {promoResult && <Alert severity={promoResult.ok ? 'success' : 'error'} sx={{ mt: 1 }}>{promoResult.text}</Alert>}
          </Box>

          <Button component={RouterLink} to="/order" variant="contained" fullWidth size="large">Оформить заявку</Button>
        </Paper>
      </Box>
    </>
  );
}
