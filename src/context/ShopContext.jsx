import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MAX_HOURS, PROMO_CODES } from '../utils/cartUtils';

const ShopContext = createContext(null);

// Корзина, избранное и промокод. Всё хранится в localStorage (хук useLocalStorage).
export function ShopProvider({ children }) {
  const [rawCart, setCart] = useLocalStorage('supertutor-cart', []);
  const [rawFavorites, setFavorites] = useLocalStorage('supertutor-favorites', []);
  const [rawPromo, setPromo] = useLocalStorage('supertutor-promo', '');

  // Данные из localStorage могли быть испорчены вручную — приводим к безопасному виду.
  const cart = useMemo(
    () =>
      Array.isArray(rawCart)
        ? rawCart.filter((item) => item && Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= MAX_HOURS)
        : [],
    [rawCart]
  );
  const favorites = useMemo(() => (Array.isArray(rawFavorites) ? rawFavorites.filter(Number.isInteger) : []), [rawFavorites]);
  const promoCode = PROMO_CODES[rawPromo] ? rawPromo : '';

  // Если корзина в хранилище была «грязной», перезаписываем чистой версией.
  useEffect(() => {
    if (cart.length !== (Array.isArray(rawCart) ? rawCart.length : -1)) setCart(cart);
  }, [cart, rawCart, setCart]);

  const addToCart = useCallback(
    (id) => {
      setCart((current) => {
        const item = current.find((line) => line.id === id);
        if (item) {
          return current.map((line) => (line.id === id ? { ...line, quantity: Math.min(line.quantity + 1, MAX_HOURS) } : line));
        }
        return [...current, { id, quantity: 1 }];
      });
    },
    [setCart]
  );

  const removeFromCart = useCallback((id) => setCart((current) => current.filter((line) => line.id !== id)), [setCart]);

  const changeQuantity = useCallback(
    (id, delta) =>
      setCart((current) =>
        current.map((line) => (line.id === id ? { ...line, quantity: Math.min(Math.max(line.quantity + delta, 1), MAX_HOURS) } : line))
      ),
    [setCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromo('');
  }, [setCart, setPromo]);

  const toggleFavorite = useCallback(
    (id) => setFavorites((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id])),
    [setFavorites]
  );

  // Возвращает { ok, text } — компонент сам решает, как показать сообщение.
  const applyPromo = useCallback(
    (rawCode) => {
      const code = rawCode.trim().toUpperCase();
      if (code === '') return { ok: false, text: 'Введите промокод.' };
      if (!PROMO_CODES[code]) return { ok: false, text: 'Такого промокода нет.' };
      setPromo(code);
      return { ok: true, text: `Промокод применён: ${PROMO_CODES[code].label}` };
    },
    [setPromo]
  );

  const value = useMemo(
    () => ({ cart, favorites, promoCode, addToCart, removeFromCart, changeQuantity, clearCart, toggleFavorite, applyPromo }),
    [cart, favorites, promoCode, addToCart, removeFromCart, changeQuantity, clearCart, toggleFavorite, applyPromo]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShop() {
  return useContext(ShopContext);
}
