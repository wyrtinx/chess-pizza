import { useState, type ComponentProps } from 'react';

import { useT } from '../../i18n';
import { cn } from '../../lib';
import { Stripes } from '../Stripes/Stripes';

export type ProductImageRatio = '4:3' | '1:1' | '4:5';

export interface ProductImageProps extends Omit<ComponentProps<'div'>, 'children'> {
  src?: string;
  alt: string;
  ratio?: ProductImageRatio;
  caption?: string;
  hideCaption?: boolean;
}

const ratioClasses = {
  '4:3': 'aspect-4/3',
  '1:1': 'aspect-square',
  '4:5': 'aspect-4/5',
} satisfies Record<ProductImageRatio, string>;

export function ProductImage({
  src,
  alt,
  ratio = '4:3',
  caption,
  hideCaption = false,
  className,
  ...props
}: ProductImageProps) {
  const t = useT();
  const [failedSrc, setFailedSrc] = useState<string>();
  const failed = src !== undefined && src === failedSrc;

  return (
    <div
      className={cn(
        'relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-placeholder',
        ratioClasses[ratio],
        className,
      )}
      {...props}
    >
      <Stripes />
      {!hideCaption && (
        <span
          aria-hidden
          className="relative rounded-md bg-field px-12 py-8 text-label-meta text-secondary"
        >
          {caption ?? t('common.photo')}
        </span>
      )}
      {src === undefined && alt !== '' && <span className="sr-only">{alt}</span>}
      {/* A failed image stays in the DOM, transparent, so screen readers still get its alt */}
      {src !== undefined && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className={cn('absolute inset-0 size-full object-cover', failed && 'opacity-0')}
        />
      )}
    </div>
  );
}
