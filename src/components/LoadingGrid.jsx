import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

// Скелетоны: серые «заглушки» карточек, пока данные загружаются.
export default function LoadingGrid({ count = 6 }) {
  return (
    <Box role="status" aria-label="Загрузка курсов" sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' } }}>
      {Array.from({ length: count }, (_, index) => (
        <Box key={index}>
          <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto', borderRadius: 1 }} />
          <Skeleton width="70%" sx={{ mt: 1, fontSize: '1.4rem' }} />
          <Skeleton width="90%" />
          <Skeleton width="40%" />
        </Box>
      ))}
    </Box>
  );
}
