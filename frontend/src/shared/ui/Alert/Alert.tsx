import type { ComponentType, HTMLAttributes } from 'react';

import {
  AlertCircleIcon,
  CheckCircleIcon,
  InfoIcon,
  TruckIcon,
  XIcon,
  type IconProps,
} from '../../assets/icons';
import { useT } from '../../i18n';
import { cn } from '../../lib';
import { Button, type ButtonVariant } from '../Button/Button';

export type AlertTone = 'info' | 'success' | 'danger' | 'promo';

export interface AlertAction {
  label: string;
  onClick: () => void;
}

export interface AlertProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  tone?: AlertTone;
  title?: string;
  text: string;
  showIcon?: boolean;
  action?: AlertAction;
  actionBelow?: boolean;
  onClose?: () => void;
}

const toneClasses = {
  info: {
    root: 'bg-surface-2',
    title: 'text-primary',
    icon: InfoIcon,
    iconColor: 'text-icon-default',
    button: 'secondary',
  },
  success: {
    root: 'bg-success-tint',
    title: 'text-success',
    icon: CheckCircleIcon,
    iconColor: 'text-icon-success',
    button: 'sage',
  },
  danger: {
    root: 'bg-danger-tint',
    title: 'text-danger',
    icon: AlertCircleIcon,
    iconColor: 'text-icon-danger',
    button: 'outline',
  },
  promo: {
    root: 'bg-accent-tint',
    title: 'text-accent',
    icon: TruckIcon,
    iconColor: 'text-icon-accent',
    button: 'soft',
  },
} satisfies Record<
  AlertTone,
  {
    root: string;
    title: string;
    icon: ComponentType<IconProps>;
    iconColor: string;
    button: ButtonVariant;
  }
>;

export function Alert({
  tone = 'info',
  title,
  text,
  showIcon = true,
  action,
  actionBelow = false,
  onClose,
  className,
  ...props
}: AlertProps) {
  const t = useT();
  const style = toneClasses[tone];
  const Icon = style.icon;

  const actionButton = action && (
    <Button
      label={action.label}
      onClick={action.onClick}
      variant={style.button}
      size="sm"
      className="shrink-0"
    />
  );

  // <output> takes phrasing content only, so the inner blocks are spans
  const content = (
    <>
      {showIcon && (
        <Icon
          size={20}
          className={style.iconColor}
        />
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-4">
        {title !== undefined && <span className={cn('text-label-m', style.title)}>{title}</span>}
        <span className="text-body-xs text-secondary">{text}</span>
        {actionBelow && actionButton && <span className="flex pt-8">{actionButton}</span>}
      </span>
      {!actionBelow && actionButton}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t('common.close')}
          className="relative flex shrink-0 rounded-full text-icon-muted outline-none after:absolute after:-inset-12 focus-visible:shadow-focus-ring"
        >
          <XIcon size={20} />
        </button>
      )}
    </>
  );

  const classes = cn('flex items-center gap-12 rounded-md px-20 py-16', style.root, className);

  if (tone === 'danger') {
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
