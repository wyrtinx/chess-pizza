import type { ComponentProps, ComponentType } from 'react';

import { Link as RouterLink } from 'react-router';

import type { IconProps } from '../../assets/icons';
import { cn } from '../../lib';
import { Counter } from '../Counter/Counter';
import { Spinner } from '../Spinner/Spinner';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'soft'
  | 'ghost'
  | 'sage'
  | 'sageSoft'
  | 'danger'
  | 'dangerSolid';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonOwnProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ComponentType<IconProps>;
  iconRight?: ComponentType<IconProps>;
  count?: number;
  full?: boolean;
  hideLabel?: boolean;
}

interface ButtonAsButtonProps extends ButtonOwnProps, Omit<ComponentProps<'button'>, 'children'> {
  href?: never;
  loading?: boolean;
}

interface ButtonAsLinkProps extends ButtonOwnProps, Omit<ComponentProps<'a'>, 'children' | 'href'> {
  href: string;
  loading?: never;
  disabled?: never;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const variantClasses = {
  primary: {
    base: 'bg-accent text-on-accent shadow-s',
    interactive: 'hover:bg-accent-hover active:bg-accent-pressed',
    onAccent: true,
  },
  secondary: {
    base: 'text-primary inset-ring inset-ring-strong',
    interactive: 'hover:bg-hover active:bg-pressed',
    onAccent: false,
  },
  outline: {
    base: 'bg-field text-body inset-ring inset-ring-control',
    interactive: 'hover:bg-surface active:bg-surface-2',
    onAccent: false,
  },
  soft: {
    base: 'bg-surface text-primary',
    interactive: 'hover:bg-surface-2 active:bg-surface-pressed',
    onAccent: false,
  },
  ghost: {
    base: 'text-muted',
    interactive: 'hover:bg-hover active:bg-pressed',
    onAccent: false,
  },
  sage: {
    base: 'bg-success text-on-accent',
    interactive: 'hover:bg-success-hover active:bg-success-pressed',
    onAccent: true,
  },
  sageSoft: {
    base: 'bg-success-tint text-success inset-ring inset-ring-success',
    interactive: 'hover:bg-success-tint-hover active:bg-success-tint-pressed',
    onAccent: false,
  },
  danger: {
    base: 'bg-danger-tint text-danger inset-ring inset-ring-danger-soft',
    interactive: 'hover:bg-danger-tint-hover active:bg-danger-tint-pressed',
    onAccent: false,
  },
  dangerSolid: {
    base: 'bg-danger text-on-accent',
    interactive: 'hover:bg-danger-hover active:bg-danger-pressed',
    onAccent: true,
  },
} satisfies Record<ButtonVariant, { base: string; interactive: string; onAccent: boolean }>;

const sizeClasses = {
  xs: {
    withLabel: 'h-control-xs gap-control-gap-xs px-control-pad-x-xs text-label-xs',
    iconOnly: 'size-control-xs',
    icon: 16,
    iconOnlyIcon: 16,
  },
  sm: {
    withLabel: 'h-control-sm gap-control-gap-sm px-control-pad-x-sm text-label-s',
    iconOnly: 'size-control-sm',
    icon: 16,
    iconOnlyIcon: 20,
  },
  md: {
    withLabel: 'h-control-md gap-control-gap-md px-control-pad-x-md text-label-m',
    iconOnly: 'size-control-md',
    icon: 16,
    iconOnlyIcon: 20,
  },
  lg: {
    withLabel: 'h-control-lg gap-control-gap-lg px-control-pad-x-lg text-label-l',
    iconOnly: 'size-control-lg',
    icon: 20,
    iconOnlyIcon: 20,
  },
} satisfies Record<
  ButtonSize,
  { withLabel: string; iconOnly: string; icon: 16 | 20; iconOnlyIcon: 16 | 20 }
>;

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  count,
  full = false,
  hideLabel = false,
  className,
  ...rest
}: ButtonProps) {
  const variantStyle = variantClasses[variant];
  const sizeStyle = sizeClasses[size];
  const iconSize = hideLabel ? sizeStyle.iconOnlyIcon : sizeStyle.icon;
  const loading = rest.loading === true;

  const classes = (state: string | false) =>
    cn(
      'inline-flex items-center justify-center rounded-md whitespace-nowrap outline-none focus-visible:shadow-focus-ring',
      hideLabel ?
        cn(
          'relative after:absolute after:top-1/2 after:left-1/2 after:size-touch after:-translate-x-1/2 after:-translate-y-1/2',
          sizeStyle.iconOnly,
        )
      : sizeStyle.withLabel,
      variantStyle.base,
      state,
      full && 'w-full',
      className,
    );

  const content = (
    <>
      {loading ?
        <Spinner
          size={iconSize}
          tone={variantStyle.onAccent ? 'onAccent' : 'accent'}
        />
      : Icon && <Icon size={iconSize} />}
      {!hideLabel && label}
      {count !== undefined && (
        <Counter
          value={count}
          size="md"
          tone={variantStyle.onAccent ? 'onAccent' : 'neutral'}
        />
      )}
      {IconRight && <IconRight size={iconSize} />}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...linkProps } = rest;

    return (
      <RouterLink
        to={href}
        aria-label={hideLabel ? label : undefined}
        className={classes(variantStyle.interactive)}
        {...linkProps}
      >
        {content}
      </RouterLink>
    );
  }

  const { loading: _loading, disabled = false, type = 'button', onClick, ...buttonProps } = rest;

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      aria-label={hideLabel ? label : undefined}
      className={classes(
        disabled ? 'cursor-not-allowed opacity-45 shadow-none'
        : loading ? 'cursor-default'
        : variantStyle.interactive,
      )}
      onClick={(event) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
