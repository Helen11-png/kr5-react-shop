// productUtils.js — чистые функции для работы с товарами (без React и без DOM).

export const CATEGORIES = {
  exams: 'Подготовка к экзаменам',
  languages: 'Языки',
  it: 'IT',
  finance: 'Финансы',
  creative: 'Творчество',
  other: 'Разное'
};

export const SORT_OPTIONS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Цена: сначала дешёвые' },
  { value: 'price-desc', label: 'Цена: сначала дорогие' },
  { value: 'title-asc', label: 'Название: А — Я' },
  { value: 'rating-desc', label: 'Рейтинг: высокий — низкий' }
];

export const PAGE_SIZE = 6;

export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

export function getFinalPrice(product) {
  return Math.round(product.price * (1 - product.discountPercent / 100));
}

export function getCategoryName(key) {
  return CATEGORIES[key] || 'Без категории';
}

export function getStatusText(product) {
  return product.isAvailable ? 'Есть свободные места' : 'Нет мест';
}

export function searchProducts(list, query) {
  const text = query.trim().toLowerCase();
  if (!text) return list;
  return list.filter((product) => product.title.toLowerCase().includes(text));
}

export function filterByCategory(list, category) {
  return category === 'all' ? list : list.filter((product) => product.category === category);
}

// Сортировка всегда по КОПИИ массива: sort() меняет исходный массив,
// а исходные данные (и состояние React) менять нельзя.
export function sortProducts(list, mode) {
  const copy = [...list];
  switch (mode) {
    case 'price-asc':
      return copy.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
    case 'price-desc':
      return copy.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
    case 'title-asc':
      return copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    case 'rating-desc':
      return copy.sort((a, b) => b.rating - a.rating);
    default:
      return copy;
  }
}

// Поиск + категория + «только в наличии» + сортировка.
export function getVisibleProducts(list, { query, category, sort, onlyAvailable }) {
  let result = searchProducts(list, query);
  result = filterByCategory(result, category);
  if (onlyAvailable) result = result.filter((product) => product.isAvailable);
  return sortProducts(result, sort);
}

// Подмножество массива для одной страницы (страницы нумеруются с 1).
export function paginate(list, page, pageSize = PAGE_SIZE) {
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

export function getPageCount(total, pageSize = PAGE_SIZE) {
  return Math.max(1, Math.ceil(total / pageSize));
}

export function calculateAveragePrice(list) {
  if (list.length === 0) return 0;
  return Math.round(list.reduce((sum, product) => sum + getFinalPrice(product), 0) / list.length);
}
