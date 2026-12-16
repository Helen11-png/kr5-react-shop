// После сборки копирует index.html в 404.html.
// GitHub Pages показывает 404.html для неизвестных адресов, а в нём лежит то же SPA,
// поэтому прямые ссылки вида /catalog/3 открываются и React Router их обрабатывает.
import { copyFileSync, existsSync } from 'node:fs';

if (existsSync('dist/index.html')) {
  copyFileSync('dist/index.html', 'dist/404.html');
  console.log('dist/404.html создан');
}
