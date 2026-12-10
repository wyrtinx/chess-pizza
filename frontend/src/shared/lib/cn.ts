import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Custom @theme keys from app/styles/index.css that tailwind-merge cannot guess
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'bg-image': ['bg-stripes'],
      duration: [{ duration: ['modal-in', 'sheet-in', 'dialog-out'] }],
      scale: [{ scale: ['modal-from'] }],
      'translate-x': [{ 'translate-x': ['panel-hidden'] }],
    },
    theme: {
      font: ['body', 'heading'],
      text: [
        'display',
        'h1',
        'h2',
        'h3',
        'h4',
        'stat',
        'title-l',
        'title-m',
        'body-l',
        'body-m',
        'body-s',
        'body-xs',
        'body-2xs',
        'label-l',
        'label-m',
        'label-s',
        'label-xs',
        'label-2xs',
        'label-3xs',
        'label-nav',
        'label-meta',
        'label-code',
        'label-number',
      ],
      spacing: [
        'gutter',
        'section',
        'grid',
        'card',
        'touch',
        'counter-sm',
        'logo-sm',
        'logo-lg',
        'radio',
        'nav-underline',
        'textarea',
        'empty-illustration',
        'status-dot',
        'modal-sm',
        'modal-md',
        'modal-lg',
        'dialog-panel',
        'grabber',
        'grabber-offset',
        'qty-btn-sm',
        'qty-btn-md',
        'skeleton-text',
        (value: string) => value.startsWith('control-'),
      ],
      shadow: [
        'xs',
        's',
        'm',
        'l',
        'focus-glow',
        'focus-glow-inverse',
        'focus-ring',
        'focus-ring-inverse',
      ],
      container: ['content'],
      animate: ['spinner', 'skeleton', 'pop', 'toast-in', 'toast-out'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
