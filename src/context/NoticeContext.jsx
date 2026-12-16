import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const NoticeContext = createContext(null);

// notify('текст') показывает короткое сообщение внизу экрана (вместо alert()).
export function NoticeProvider({ children }) {
  const [notice, setNotice] = useState({ open: false, text: '' });

  const notify = useCallback((text) => setNotice({ open: true, text }), []);
  const close = (event, reason) => {
    if (reason === 'clickaway') return;
    setNotice((current) => ({ ...current, open: false }));
  };

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <NoticeContext.Provider value={value}>
      {children}
      <Snackbar open={notice.open} autoHideDuration={3000} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={close} severity="success" variant="filled" sx={{ width: '100%' }}>
          {notice.text}
        </Alert>
      </Snackbar>
    </NoticeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNotice() {
  return useContext(NoticeContext);
}
