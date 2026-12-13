import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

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

const CARD_CLASSES = 'flex items-center gap-12 rounded-md bg-inverse px-16 py-12 shadow-l';

const AUTO_CLOSE_MS = 4000;
const MAX_VISIBLE = 3;

type ToastContentProps = Pick<ToastProps, 'message' | 'onClose'> & { tone: ToastTone };

function ToastContent({ tone, message, onClose }: ToastContentProps) {
  const t = useT();
  const style = toneClasses[tone];
  const Icon = style.icon;

  return (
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
}

function ToastCard({ tone = 'success', message, onClose, className, ...props }: ToastProps) {
  return (
    <div
      className={cn(CARD_CLASSES, className)}
      {...props}
    >
      <ToastContent
        tone={tone}
        message={message}
        onClose={onClose}
      />
    </div>
  );
}

export function Toast({ tone = 'success', message, onClose, className, ...props }: ToastProps) {
  const content = (
    <ToastContent
      tone={tone}
      message={message}
      onClose={onClose}
    />
  );

  if (tone === 'error') {
    return (
      <div
        role="alert"
        className={cn(CARD_CLASSES, className)}
        {...props}
      >
        {content}
      </div>
    );
  }

  return (
    <output
      className={cn(CARD_CLASSES, className)}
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

function findTopModalDialog() {
  return [...document.querySelectorAll('dialog')].findLast((d) => d.matches(':modal')) ?? null;
}

function useTopModalDialog() {
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);

  useEffect(() => {
    const update = () => setDialog(findTopModalDialog());
    update();

    const observer = new MutationObserver(update);
    // childList: a dialog removed from the DOM while still open never loses its open attribute here
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributeFilter: ['open'],
    });
    return () => observer.disconnect();
  }, []);

  return dialog;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<QueuedToast[]>([]);
  const nextId = useRef(0);
  const container = useTopModalDialog();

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

  const announce = (isError: boolean) =>
    toasts
      .filter((toast) => (toast.tone === 'error') === isError)
      .map((toast) => <span key={toast.id}>{toast.message}</span>);

  const region = (
    <div className="pointer-events-none fixed inset-x-gutter bottom-24 z-50 flex flex-col gap-8 sm:items-center">
      <output className="sr-only">{announce(false)}</output>
      <div
        role="alert"
        className="sr-only"
      >
        {announce(true)}
      </div>
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={close}
          onExited={remove}
        />
      ))}
    </div>
  );

  return (
    <ToastContext value={api}>
      {children}
      {createPortal(region, container ?? document.body)}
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
    <ToastCard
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
