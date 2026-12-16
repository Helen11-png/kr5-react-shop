import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/productsApi';

const ProductsContext = createContext(null);

// Загружает список товаров один раз для всего приложения.
// Состояния: loading (идёт загрузка), error (текст ошибки или ''), products (данные).
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    getProducts({ signal: controller.signal })
      .then((data) => setProducts(data))
      .catch((err) => {
        if (err.name !== 'AbortError') setError('Не удалось загрузить каталог. Проверьте соединение и попробуйте ещё раз.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Функция очистки: если компонент размонтирован, запрос отменяется.
    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);
  const value = useMemo(() => ({ products, loading, error, reload }), [products, loading, error, reload]);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProducts() {
  return useContext(ProductsContext);
}
