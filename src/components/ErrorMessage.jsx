import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';

export default function ErrorMessage({ text, onRetry }) {
  return (
    <Alert
      severity="error"
      variant="filled"
      action={onRetry && <Button color="inherit" size="small" onClick={onRetry}>Повторить</Button>}
      sx={{ my: 2 }}
    >
      {text}
    </Alert>
  );
}
