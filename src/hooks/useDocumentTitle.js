import { useEffect } from 'react';

// Меняет заголовок вкладки браузера для текущей страницы.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — SuperTutor` : 'SuperTutor — каталог курсов';
  }, [title]);
}
