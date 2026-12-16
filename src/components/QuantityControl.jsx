import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { MAX_HOURS } from '../utils/cartUtils';

// Выбор количества академических часов: «−», значение, «+».
export default function QuantityControl({ title, quantity, onDecrease, onIncrease }) {
  return (
    <Box role="group" aria-label={`Количество часов: ${title}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
      <Button variant="contained" onClick={onDecrease} disabled={quantity <= 1} aria-label={`Уменьшить количество часов: ${title}`} sx={{ minWidth: 44, px: 0 }}>−</Button>
      <Typography component="span" sx={{ minWidth: '3ch', textAlign: 'center', fontWeight: 700 }}>{quantity} ч</Typography>
      <Button variant="contained" onClick={onIncrease} disabled={quantity >= MAX_HOURS} aria-label={`Увеличить количество часов: ${title}`} sx={{ minWidth: 44, px: 0 }}>+</Button>
    </Box>
  );
}
