import type { ImgHTMLAttributes } from 'react';
import type { ImageAsset } from '../data/images';

interface ResponsiveImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes' | 'width' | 'height'> {
  image: ImageAsset;
  /** How wide the image renders, so the browser picks the smallest adequate file. */
  sizes: string;
  alt: string;
  /** Above-the-fold (LCP) image: load eagerly with high fetch priority instead of lazily. */
  priority?: boolean;
}

/**
 * <picture> with AVIF and WebP variants and a JPEG fallback. `picture` is styled
 * `display: contents` (index.css), so classes on the <img> lay out exactly as if the
 * <img> were rendered on its own.
 */
export default function ResponsiveImage({ image, sizes, priority = false, ...imgProps }: ResponsiveImageProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={image.webpSrcSet} sizes={sizes} />
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? undefined : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        {...imgProps}
      />
    </picture>
  );
}
