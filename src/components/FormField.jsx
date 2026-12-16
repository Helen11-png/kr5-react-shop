import TextField from '@mui/material/TextField';

// Переиспользуемое поле формы на базе MUI TextField (controlled-компонент).
// value и onChange приходят из родителя — единственный источник правды это состояние формы.
// Ошибка выводится через error + helperText, MUI сам связывает её с полем через aria-describedby.
export default function FormField({ label, name, value, onChange, onBlur, error, hint, required = true, ...rest }) {
  return (
    <TextField
      id={`field-${name}`}
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={Boolean(error)}
      helperText={error || hint || ' '}
      required={required}
      fullWidth
      {...rest}
    />
  );
}
