// formValidation.js — проверка формы заявки.
// Функция получает данные формы и возвращает объект ошибок: { имяПоля: 'текст' }.
// Пустой объект значит «ошибок нет».

export const EMPTY_ORDER_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  date: '',
  comment: '',
  agreement: false
};

export function formatPhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('7') || digits.startsWith('8')) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  if (digits === '') return '';

  let result = '+7 (' + digits.slice(0, 3);
  if (digits.length > 3) result += ') ' + digits.slice(3, 6);
  if (digits.length > 6) result += '-' + digits.slice(6, 8);
  if (digits.length > 8) result += '-' + digits.slice(8, 10);
  return result;
}

export function validateOrderForm(data) {
  const errors = {};

  if (data.name.trim().length < 2) {
    errors.name = 'Введите имя (не меньше 2 символов).';
  }

  const email = data.email.trim();
  if (email === '') {
    errors.email = 'Введите e-mail.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Введите корректный e-mail, например example@mail.ru.';
  }

  if (!/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(data.phone)) {
    errors.phone = 'Введите телефон в формате +7 (900) 000-00-00.';
  }

  if (data.subject === '') {
    errors.subject = 'Выберите предмет.';
  }

  // Дата необязательна, но не может быть в прошлом (формат ГГГГ-ММ-ДД сравнивается как строка).
  if (data.date !== '' && data.date < new Date().toLocaleDateString('sv')) {
    errors.date = 'Дата не может быть в прошлом.';
  }

  if (data.comment.length > 300) {
    errors.comment = 'Комментарий не длиннее 300 символов.';
  }

  if (!data.agreement) {
    errors.agreement = 'Необходимо согласие на обработку данных.';
  }

  return errors;
}
