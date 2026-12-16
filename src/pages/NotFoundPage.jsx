import { Link as RouterLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import EmptyState from '../components/EmptyState';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Страница 404: подключена в маршрутизации по пути '*'.
export default function NotFoundPage({ text = 'Такой страницы не существует.' }) {
  useDocumentTitle('Страница не найдена');

  return (
    <>
      <Typography variant="h1" gutterBottom>404</Typography>
      <EmptyState title="Страница не найдена" text={text}>
        <Button component={RouterLink} to="/" variant="contained" sx={{ mr: 1 }}>На главную</Button>
        <Button component={RouterLink} to="/catalog" variant="outlined">В каталог</Button>
      </EmptyState>
    </>
  );
}
