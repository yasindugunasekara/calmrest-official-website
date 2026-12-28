const widths = [480, 800, 1200];
const shapes: Record<string, [number, number]> = {
  aerial: [2000, 1125], sunset: [1200, 1200], lane: [576, 768], 'house-night': [1200, 1800], loungers: [1200, 1800],
};

/** A property photo from /photos. The parent sets the visible shape. */
export default function Photo({ name, alt, sizes = '100vw', eager = false, className = '' }: {
  name: string; alt: string; sizes?: string; eager?: boolean; className?: string;
}) {
  const [width, height] = shapes[name] ?? [1024, 1536];
  const files = name === 'aerial' ? [640, 1280, 2000] : name === 'lane' ? [480, 800] : widths;
  const url = (size: number) => `/photos/${name}-${size}.webp`;
  return (
    <img
      src={url(files[1])}
      srcSet={files.map((size) => `${url(size)} ${Math.min(size, width)}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
}
