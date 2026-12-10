import { useEffect, useRef, type ComponentProps } from 'react';

import { XIcon } from '../../assets/icons';
import { useT } from '../../i18n';
import { cn } from '../../lib';
import { Button } from '../Button/Button';

export type DialogVariant = 'modal' | 'panel';
export type DialogSize = 'sm' | 'md' | 'lg';

type DialogLabelProps =
  | { 'aria-labelledby': string; 'aria-label'?: never }
  | { 'aria-label': string; 'aria-labelledby'?: never };

export type DialogProps = Omit<
  ComponentProps<'dialog'>,
  'ref' | 'open' | 'onClose' | 'onCancel' | 'aria-label' | 'aria-labelledby'
> &
  DialogLabelProps & {
    open: boolean;
    onClose: () => void;
    variant?: DialogVariant;
    size?: DialogSize;
    showClose?: boolean;
  };

const sizeClasses = {
  sm: 'sm:max-w-modal-sm',
  md: 'sm:max-w-modal-md',
  lg: 'sm:max-w-modal-lg',
} satisfies Record<DialogSize, string>;

const variantClasses = {
  modal: {
    root: 'pt-48 open:duration-sheet-in open:backdrop:duration-sheet-in sm:items-center sm:justify-center sm:p-24 sm:open:duration-modal-in sm:open:backdrop:duration-modal-in',
    surface:
      'h-full translate-y-full rounded-t-lg shadow-l group-open:duration-sheet-in starting:group-open:translate-y-full sm:h-auto sm:max-h-full sm:translate-y-12 sm:scale-modal-from sm:rounded-lg sm:opacity-0 sm:group-open:duration-modal-in sm:starting:group-open:translate-y-12 sm:starting:group-open:scale-modal-from sm:starting:group-open:opacity-0',
    close: 'top-12 right-16 sm:top-16',
  },
  panel: {
    root: 'open:duration-sheet-in open:backdrop:duration-sheet-in sm:justify-end sm:p-16',
    surface:
      'h-full translate-y-full group-open:duration-sheet-in starting:group-open:translate-y-full sm:w-dialog-panel sm:translate-x-panel-hidden sm:translate-y-0 sm:rounded-lg sm:shadow-l sm:starting:group-open:translate-x-panel-hidden sm:starting:group-open:translate-y-0',
    close: 'top-16 right-16 sm:top-24 sm:right-24',
  },
} satisfies Record<DialogVariant, { root: string; surface: string; close: string }>;

export function Dialog({
  open,
  onClose,
  variant = 'modal',
  size = 'sm',
  showClose = true,
  className,
  children,
  ...props
}: DialogProps) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  const styles = variantClasses[variant];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;

    let pressedOnBackdrop = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOnBackdrop = event.target === dialog;
    };
    const handleClick = (event: MouseEvent) => {
      if (pressedOnBackdrop && event.target === dialog) onClose();
    };
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('click', handleClick);

    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('click', handleClick);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return undefined;

    const opener = document.activeElement;
    const page = document.documentElement;
    const { overflow, scrollbarGutter } = page.style;
    if (window.innerWidth > page.clientWidth) page.style.scrollbarGutter = 'stable';
    page.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();

    return () => {
      dialog.close();
      page.style.overflow = overflow;
      page.style.scrollbarGutter = scrollbarGutter;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cn(
        'group fixed inset-0 m-0 hidden size-auto max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-body transition transition-discrete duration-dialog-out ease-in open:flex open:ease-out',
        'backdrop:bg-scrim backdrop:opacity-0 backdrop:transition backdrop:duration-dialog-out backdrop:ease-in open:backdrop:opacity-100 open:backdrop:ease-out starting:open:backdrop:opacity-0',
        styles.root,
        className,
      )}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onClose();
      }}
      {...props}
    >
      <div
        className={cn(
          'relative flex w-full flex-col overflow-hidden bg-page transition duration-dialog-out ease-in group-open:translate-0 group-open:scale-100 group-open:opacity-100 group-open:ease-out',
          styles.surface,
          variant === 'modal' && sizeClasses[size],
        )}
      >
        {variant === 'modal' && (
          <div
            aria-hidden
            className="relative h-48 shrink-0 sm:hidden"
          >
            <span className="absolute top-grabber-offset left-1/2 h-4 w-grabber -translate-x-1/2 rounded-full bg-border-control opacity-50" />
          </div>
        )}
        {showClose && (
          <Button
            variant="ghost"
            size="md"
            icon={XIcon}
            label={t('common.close')}
            hideLabel
            className={cn('absolute z-10', styles.close)}
            onClick={onClose}
          />
        )}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
          {children}
        </div>
      </div>
    </dialog>
  );
}
