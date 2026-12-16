import Typography from '@mui/material/Typography';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

// Цена за академический час; при скидке показывается старая цена зачёркнутой.
export default function PriceBlock({ product, large = false }) {
  const hasDiscount = product.discountPercent > 0;

  return (
    <Typography component="p" variant={large ? 'h3' : 'body1'} sx={{ m: 0 }}>
      {hasDiscount && (
        <Typography component="s" color="text.secondary" sx={{ mr: 1, fontSize: '0.9em' }}>
          {formatPrice(product.price)}
        </Typography>
      )}
      <strong>{formatPrice(getFinalPrice(product))}</strong>
      <Typography component="span" color="text.secondary" sx={{ fontSize: '0.85em' }}>
        {' '}за академ. час
      </Typography>
    </Typography>
  );
}
