// ProductImage — адаптивная картинка курса: WebP с запасным JPEG и srcset (как в КР №3).
// В product.image хранится путь без размера и расширения: '/images/math'.
export default function ProductImage({ product, sizes, loading = 'lazy', style }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '') + product.image;
  const set = (ext) => `${base}-320.${ext} 320w, ${base}-480.${ext} 480w`;

  return (
    <picture>
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${base}-480.jpg`}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={product.title}
        width="480"
        height="360"
        loading={loading}
        style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '4 / 3', objectFit: 'cover', ...style }}
      />
    </picture>
  );
}
