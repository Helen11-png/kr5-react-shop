import { useState } from 'react';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Container from '@mui/material/Container';
import { useShop } from '../context/ShopContext';
import { useColorMode } from '../theme/ColorModeContext';

export default function Header() {
  const { cart, favorites } = useShop();
  const { mode, toggleMode } = useColorMode();
  const [anchor, setAnchor] = useState(null);

  const links = [
    { to: '/', label: 'Главная', end: true },
    { to: '/catalog', label: 'Каталог' },
    { to: '/favorites', label: 'Избранное', count: favorites.length },
    { to: '/cart', label: 'Корзина', count: cart.length },
    { to: '/order', label: 'Заявка' }
  ];

  const label = (link) => (
    <Badge badgeContent={link.count} color="secondary" sx={{ '& .MuiBadge-badge': { right: -14, top: 4 } }}>
      {link.label}
    </Badge>
  );

  return (
    <AppBar position="sticky" color="default" enableColorOnDark elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
      <Container maxWidth="lg" disableGutters>
        <Toolbar sx={{ gap: 1, px: { xs: 2, md: 3 } }}>
          <Button component={RouterLink} to="/" color="inherit" sx={{ fontSize: '1.2rem', mr: 'auto' }}>
            SuperTutor
          </Button>

          {/* Широкий экран: пункты в строку */}
          <Box component="nav" aria-label="Основная навигация" sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {links.map((link) => (
              <Button
                key={link.to}
                component={NavLink}
                to={link.to}
                end={link.end}
                color="inherit"
                sx={{ px: 2, borderBottom: 3, borderColor: 'transparent', borderRadius: 0, '&.active': { borderColor: 'secondary.main' } }}
              >
                {label(link)}
              </Button>
            ))}
          </Box>

          <IconButton onClick={toggleMode} color="inherit" aria-label={mode === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}>
            {mode === 'dark' ? '☀' : '☾'}
          </IconButton>

          {/* Узкий экран: меню-«бургер» */}
          <Button
            color="inherit"
            variant="outlined"
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            aria-haspopup="true"
            aria-expanded={Boolean(anchor)}
            aria-controls="mobile-menu"
            onClick={(event) => setAnchor(event.currentTarget)}
          >
            Меню
          </Button>
          <Menu id="mobile-menu" anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
            {links.map((link) => (
              <MenuItem key={link.to} component={NavLink} to={link.to} end={link.end} onClick={() => setAnchor(null)} sx={{ minHeight: 44 }}>
                {label(link)}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
