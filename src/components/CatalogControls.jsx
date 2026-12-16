import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { CATEGORIES, SORT_OPTIONS } from '../utils/productUtils';

// Панель управления каталогом: поиск, категория, сортировка, «только в наличии».
// Компонент ничего не хранит сам: значения и обработчики приходят из CatalogPage (props).
export default function CatalogControls({ filters, onChange, onReset, hideCategory = false }) {
  const handle = (name) => (event) => {
    const target = event.target;
    onChange(name, target.type === 'checkbox' ? target.checked : target.value);
  };

  return (
    <Box
      component="form"
      role="search"
      aria-label="Поиск и сортировка курсов"
      onSubmit={(event) => event.preventDefault()}
      sx={{ display: 'grid', gap: 2, mb: 3, p: 2, borderRadius: 2, border: 1, borderColor: 'divider', gridTemplateColumns: { xs: '1fr', md: hideCategory ? '2fr 1fr' : '2fr 1fr 1fr' } }}
    >
      <TextField label="Поиск по названию" type="search" value={filters.query} onChange={handle('query')} placeholder="Например, физика" fullWidth />

      {!hideCategory && (
        <TextField select label="Категория" value={filters.category} onChange={handle('category')} fullWidth>
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(CATEGORIES).map(([key, name]) => (
            <MenuItem key={key} value={key}>{name}</MenuItem>
          ))}
        </TextField>
      )}

      <TextField select label="Сортировка" value={filters.sort} onChange={handle('sort')} fullWidth>
        {SORT_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
        ))}
      </TextField>

      <Box sx={{ gridColumn: { md: '1 / -1' }, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
        <FormControlLabel control={<Switch checked={filters.onlyAvailable} onChange={handle('onlyAvailable')} />} label="Только со свободными местами" />
        <Button variant="outlined" onClick={onReset}>Сбросить фильтры</Button>
      </Box>
    </Box>
  );
}
