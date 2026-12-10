import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

import { AlertCircleIcon, CheckIcon, InfoIcon, XIcon, type IconProps } from '../../assets/icons';
import { useT } from '../../i18n';
import { cn } from '../../lib';
import { ToastContext, type ToastOptions, type ToastTone } from './use-toast';

export interface ToastProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  tone?: ToastTone;
  message: string;
  onClose?: () => void;
}

export interface ToastProviderProps {
  children: ReactNode;
}

const toneClasses = {
  success: { badge: 'bg-success-tint', icon: CheckIcon, iconColor: 'text-icon-success' },
  error: { badge: 'bg-danger-tint', icon: AlertCircleIcon, iconColor: 'text-icon-danger' },
  info: { badge: 'bg-accent-tint', icon: InfoIcon, iconColor: 'text-icon-accent' },
} satisfies Record<ToastTone, { badge: string; icon: ComponentType<IconProps>; iconColor: string }>;

const AUTO_CLOSE_MS = 4000;
const MAX_VISIBLE = 3;

export function Toast({ tone = 'success', message, onClose, className, ...props }: ToastProps) {
  const t = useT();
  const style = toneClasses[tone];
  const Icon = style.icon;

  const content = (
    <>
      <span
        className={cn(
          'flex size-24 shrink-0 items-center justify-center rounded-full',
          style.badge,
        )}
      >
        <Icon
          size={16}
          className={style.iconColor}
        />
      </span>
      <span className="min-w-0 flex-1 text-label-m text-on-inverse">{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t('common.close')}
          className="relative flex shrink-0 rounded-full text-on-inverse-muted outline-none after:absolute after:top-1/2 after:left-1/2 after:size-touch after:-translate-x-1/2 after:-translate-y-1/2 focus-visible:shadow-focus-ring-inverse"
        >
          <XIcon size={16} />
        </button>
      )}
    </>
  );

  const classes = cn(
    'flex items-center gap-12 rounded-md bg-inverse px-16 py-12 shadow-l',
    className,
  );

  if (tone === 'error') {
    return (
      <div
        role="alert"
        className={classes}
        {...props}
      >
        {content}
      </div>
    );
  }

  return (
    <output
      className={classes}
      {...props}
    >
      {content}
    </output>
  );
}

interface QueuedToast extends ToastOptions {
  id: number;
  closing: boolean;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<QueuedToast[]>([]);
  const nextId = useRef(0);

  const show = useCallback((options: ToastOptions) => {
    nextId.current += 1;
    const toast = { ...options, id: nextId.current, closing: false };
    setToasts((current) => [...current, toast].slice(-MAX_VISIBLE));
  }, []);

  const close = useCallback((id: number) => {
    setToasts((current) =>
      current.map((toast) => (toast.id === id ? { ...toast, closing: true } : toast)),
    );
  }, []);

  const remove = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const api = useMemo(() => ({ show }), [show]);

  const regionRef = useRef<HTMLDivElement>(null);
  const shownId = useRef(0);
  const lastId = toasts.at(-1)?.id;

  // Re-showing the popover puts it above a <dialog> opened with showModal() after it
  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!region?.isConnected) return;
    const isOpen = region.matches(':popover-open');

    if (lastId === undefined) {
      if (isOpen) region.hidePopover();
      return;
    }
    if (isOpen && lastId === shownId.current) return;

    shownId.current = lastId;
    if (isOpen) region.hidePopover();
    region.showPopover();
  }, [lastId]);

  return (
    <ToastContext value={api}>
      {children}
      <div
        ref={regionRef}
        popover="manual"
        className="pointer-events-none fixed inset-x-gutter top-auto bottom-24 m-0 flex h-auto w-auto flex-col items-stretch gap-8 overflow-visible border-0 bg-transparent p-0 not-open:hidden sm:items-center"
      >
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onClose={close}
            onExited={remove}
          />
        ))}
      </div>
    </ToastContext>
  );
}

interface ToastItemProps {
  toast: QueuedToast;
  onClose: (id: number) => void;
  onExited: (id: number) => void;
}

function ToastItem({ toast, onClose, onExited }: ToastItemProps) {
  const { id, tone, message, closing } = toast;

  const autoClose = tone !== 'error' && !closing;

  useEffect(() => {
    if (!autoClose) return undefined;
    const timer = window.setTimeout(() => onClose(id), AUTO_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [id, autoClose, onClose]);

  return (
    <Toast
      tone={tone}
      message={message}
      onClose={tone === 'error' ? () => onClose(id) : undefined}
      onAnimationEnd={() => {
        if (closing) onExited(id);
      }}
      className={cn('pointer-events-auto', closing ? 'animate-toast-out' : 'animate-toast-in')}
    />
  );
}
