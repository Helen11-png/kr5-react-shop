import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import FormField from '../components/FormField';
import { createOrder } from '../api/productsApi';
import { useProducts } from '../context/ProductsContext';
import { useShop } from '../context/ShopContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EMPTY_ORDER_FORM, formatPhone, validateOrderForm } from '../utils/formValidation';
import { calculateTotals, getCartLines } from '../utils/cartUtils';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

export default function OrderPage() {
  useDocumentTitle('Заявка на курс');
  const { products } = useProducts();
  const { cart, promoCode, clearCart } = useShop();
  const [searchParams] = useSearchParams();

  // Черновик формы сохраняется в localStorage: после перезагрузки поля не пропадают.
  const [formData, setFormData] = useLocalStorage('supertutor-order-draft', EMPTY_ORDER_FORM);
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);            // { ok, text }

  // Если пришли по ссылке /order?course=3 — предмет выбирается автоматически (эффект: синхронизация с адресом).
  const courseParam = searchParams.get('course');
  useEffect(() => {
    if (courseParam) {
      setFormData((current) => ({ ...current, subject: courseParam }));
    }
  }, [courseParam, setFormData]);

  // Ошибки вычисляются из данных формы: отдельного состояния для них не нужно.
  const errors = useMemo(() => validateOrderForm({ ...EMPTY_ORDER_FORM, ...formData }), [formData]);
  const data = { ...EMPTY_ORDER_FORM, ...formData };       // гарантирует, что все поля определены (controlled-поля)
  const showError = (name) => (isSubmitted || touched[name] ? errors[name] : '');

  const lines = getCartLines(cart, products);
  const totals = calculateTotals(lines, promoCode);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : name === 'phone' ? formatPhone(value) : value;
    setFormData((current) => ({ ...current, [name]: nextValue }));
    setResult(null);
  };
  const handleBlur = (event) => setTouched((current) => ({ ...current, [event.target.name]: true }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitted(true);

    if (Object.keys(errors).length > 0) {
      setResult({ ok: false, text: 'Проверьте поля формы: есть ошибки.' });
      // Фокус на первое поле с ошибкой.
      const firstName = Object.keys(errors)[0];
      document.getElementById(`field-${firstName}`)?.focus();
      return;
    }

    setSending(true);
    setResult(null);
    try {
      await createOrder({ ...data, items: lines.map((line) => ({ id: line.id, quantity: line.quantity })), promoCode, total: totals.total });
      setResult({ ok: true, text: 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.' });
      setFormData(EMPTY_ORDER_FORM);
      setTouched({});
      setIsSubmitted(false);
      clearCart();
    } catch {
      setResult({ ok: false, text: 'Не удалось отправить заявку. Попробуйте ещё раз.' });
    } finally {
      setSending(false);
    }
  };

  const handleClearDraft = () => {
    setFormData(EMPTY_ORDER_FORM);
    setTouched({});
    setIsSubmitted(false);
    setResult(null);
  };

  return (
    <>
      <Typography variant="h1" gutterBottom>Оставить заявку</Typography>
      <Typography sx={{ mb: 3 }}>Заполните форму — мы свяжемся с вами и подберём репетитора или курс по нужному предмету.</Typography>

      <Paper variant="outlined" sx={{ p: 2, mb: 3 }} component="section" aria-labelledby="summary-title">
        <Typography id="summary-title" variant="h2" gutterBottom>Ваш заказ</Typography>
        {lines.length === 0 ? (
          <Typography>
            Корзина пуста — заявка будет отправлена как обращение за консультацией.{' '}
            <Link component={RouterLink} to="/catalog">Выбрать курсы</Link>
          </Typography>
        ) : (
          <>
            <Box component="ul" sx={{ m: 0, mb: 1, pl: 3 }}>
              {lines.map(({ product, quantity }) => (
                <li key={product.id}>{product.title} — {quantity} ч: {formatPrice(getFinalPrice(product) * quantity)}</li>
              ))}
            </Box>
            <Typography sx={{ fontWeight: 700 }}>Итого к оплате: {formatPrice(totals.total)}</Typography>
            <Link component={RouterLink} to="/cart">Изменить корзину</Link>
          </>
        )}
      </Paper>

      {result && <Alert severity={result.ok ? 'success' : 'error'} role="status" sx={{ mb: 2 }}>{result.text}</Alert>}

      <Paper component="form" variant="outlined" onSubmit={handleSubmit} noValidate sx={{ p: 2, display: 'grid', gap: 1, columnGap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' } }}>
        <FormField label="Имя" name="name" value={data.name} onChange={handleChange} onBlur={handleBlur} error={showError('name')} autoComplete="given-name" />
        <FormField label="E-mail" name="email" type="email" value={data.email} onChange={handleChange} onBlur={handleBlur} error={showError('email')} autoComplete="email" placeholder="example@mail.ru" />
        <FormField label="Телефон" name="phone" type="tel" value={data.phone} onChange={handleChange} onBlur={handleBlur} error={showError('phone')} hint="Формат: +7 (900) 000-00-00" autoComplete="tel" placeholder="+7 (900) 000-00-00" />
        <FormField label="Дата связи" name="date" type="date" value={data.date} onChange={handleChange} onBlur={handleBlur} error={showError('date')} required={false} slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: new Date().toLocaleDateString('sv') } }} />
        <Box sx={{ gridColumn: { md: '1 / -1' } }}>
          <FormField select label="Предмет" name="subject" value={data.subject} onChange={handleChange} onBlur={handleBlur} error={showError('subject')}>
            <MenuItem value="">Выберите предмет</MenuItem>
            {products.map((product) => (
              <MenuItem key={product.id} value={String(product.id)}>{product.title}</MenuItem>
            ))}
            <MenuItem value="consultation">Консультация по выбору курса</MenuItem>
          </FormField>
        </Box>
        <Box sx={{ gridColumn: { md: '1 / -1' } }}>
          <FormField label="Комментарий" name="comment" value={data.comment} onChange={handleChange} onBlur={handleBlur} error={showError('comment')} hint={`${data.comment.length}/300`} required={false} multiline minRows={3} />
        </Box>
        <Box sx={{ gridColumn: { md: '1 / -1' } }}>
          <FormControl error={Boolean(showError('agreement'))}>
            <FormControlLabel control={<Checkbox name="agreement" checked={data.agreement} onChange={handleChange} onBlur={handleBlur} />} label="Я согласен на обработку данных" />
            <FormHelperText>{showError('agreement') || ' '}</FormHelperText>
          </FormControl>
        </Box>
        <Box sx={{ gridColumn: { md: '1 / -1' }, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <Button type="submit" variant="contained" size="large" disabled={sending}>{sending ? 'Отправляем…' : 'Отправить заявку'}</Button>
          <Button type="button" variant="outlined" size="large" onClick={handleClearDraft} disabled={sending}>Очистить форму</Button>
        </Box>
      </Paper>
    </>
  );
}
