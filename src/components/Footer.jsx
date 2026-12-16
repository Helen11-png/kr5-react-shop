import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 6, py: 3, bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1 }}>
        <Typography variant="body2">© 2026 Учебный проект. Все права защищены.</Typography>
        <Typography variant="body2">Дисциплина: Фронтенд и бэкенд разработка</Typography>
      </Container>
    </Box>
  );
}
