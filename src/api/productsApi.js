// productsApi.js — API-слой. Компоненты НЕ вызывают fetch напрямую, только функции отсюда.
// Сейчас данные берутся из public/products.json. Для подключения backend достаточно
// заменить PRODUCTS_URL на '/api/products' (и ORDERS_URL на '/api/orders'):
// остальной код менять не придётся.

const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;
const ORDERS_URL = '/api/orders';

// Искусственная задержка, чтобы на локальном сервере были видны скелетоны загрузки.
// Для реального backend значение можно поставить 0.
const MOCK_DELAY_MS = 500;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }
  return response.json();
}

export async function getProducts(options = {}) {
  await wait(MOCK_DELAY_MS);
  return requestJson(PRODUCTS_URL, options);
}

// Возвращает товар или null, если такого id нет.
export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  return products.find((product) => String(product.id) === String(productId)) ?? null;
}

// Имитация отправки заявки. С backend здесь будет:
// requestJson(ORDERS_URL, { method: 'POST', headers: {...}, body: JSON.stringify(order) })
export async function createOrder(order) {
  await wait(900);
  if (!order || !order.name) {
    throw new Error('Некорректные данные заявки');
  }
  console.info('Заявка отправлена на', ORDERS_URL, '(имитация):', order);
  return { id: Date.now(), status: 'accepted' };
}
