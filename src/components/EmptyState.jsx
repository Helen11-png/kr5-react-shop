import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

// Пустое состояние: «ничего не найдено», «корзина пуста» и т. п.
export default function EmptyState({ title, text, children }) {
  return (
    <Paper variant="outlined" sx={{ p: 4, my: 2, textAlign: 'center', borderStyle: 'dashed' }}>
      <Typography variant="h3" component="h2" gutterBottom>{title}</Typography>
      {text && <Typography color="text.secondary" sx={{ mb: 2 }}>{text}</Typography>}
      {children}
    </Paper>
  );
}
