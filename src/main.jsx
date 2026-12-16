import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ColorModeProvider } from './theme/ColorModeContext';
import { NoticeProvider } from './context/NoticeContext';
import { ProductsProvider } from './context/ProductsContext';
import { ShopProvider } from './context/ShopContext';
import App from './App';
import './index.css';

// Порядок провайдеров: тема -> сообщения -> товары -> корзина/избранное.
// BrowserRouter получает basename из настройки base в vite.config.js (нужно для GitHub Pages).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ColorModeProvider>
      <NoticeProvider>
        <ProductsProvider>
          <ShopProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <App />
            </BrowserRouter>
          </ShopProvider>
        </ProductsProvider>
      </NoticeProvider>
    </ColorModeProvider>
  </StrictMode>
);
