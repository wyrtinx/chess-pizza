import { useId, useState, type ComponentProps, type ComponentType } from 'react';

import { AlertCircleIcon, EyeIcon, EyeOffIcon, type IconProps } from '../../assets/icons';
import { useT } from '../../i18n';
import { cn } from '../../lib';

interface TextFieldBaseProps {
  label: string;
  helper?: string;
  error?: string;
}

export interface TextFieldInputProps
  extends TextFieldBaseProps, Omit<ComponentProps<'input'>, 'children'> {
  multiline?: false;
  icon?: ComponentType<IconProps>;
  iconRight?: ComponentType<IconProps>;
}

export interface TextFieldTextareaProps
  extends TextFieldBaseProps, Omit<ComponentProps<'textarea'>, 'children'> {
  multiline: true;
  type?: never;
  icon?: never;
  iconRight?: never;
}

export type TextFieldProps = TextFieldInputProps | TextFieldTextareaProps;

const CONTROL_CLASSES =
  'peer min-w-0 flex-1 bg-transparent text-body-m text-primary outline-none placeholder:text-muted disabled:cursor-not-allowed';

// className goes to the wrapper (layout); every other prop goes to the <input> / <textarea>
export function TextField({
  label,
  helper,
  error,
  className,
  id,
  disabled = false,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...rest
}: TextFieldProps) {
  const t = useT();
  const fallbackId = useId();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const fieldId = id ?? fallbackId;
  const helperId = `${fieldId}-helper`;
  const errorId = `${fieldId}-error`;
  const hint =
    error ? errorId
    : helper ? helperId
    : undefined;

  const controlProps = {
    id: fieldId,
    disabled,
    'aria-invalid': error ? true : ariaInvalid,
    'aria-describedby': [hint, describedBy].filter(Boolean).join(' ') || undefined,
  };

  const boxClasses = cn(
    'relative flex rounded-md border bg-field',
    error ? 'border-danger' : 'border-control',
    !error && !disabled && 'hover:border-strong',
  );

  const focusRing = (
    <span
      aria-hidden
      className="pointer-events-none absolute -inset-px rounded-md peer-focus-visible:shadow-focus-ring"
    />
  );

  let box;
  if (rest.multiline) {
    const { multiline: _multiline, ...textareaProps } = rest;

    box = (
      <div className={cn(boxClasses, 'h-textarea')}>
        <textarea
          className={cn(CONTROL_CLASSES, 'resize-none rounded-md px-16 py-12')}
          {...controlProps}
          {...textareaProps}
        />
        {focusRing}
      </div>
    );
  } else {
    const {
      multiline: _multiline,
      icon: Icon,
      iconRight: IconRight,
      type = 'text',
      ...inputProps
    } = rest;
    const isPassword = type === 'password';

    box = (
      <div className={cn(boxClasses, 'items-center gap-8 px-16')}>
        {Icon && (
          <Icon
            size={20}
            className="text-icon-default"
          />
        )}
        <input
          type={isPassword && passwordVisible ? 'text' : type}
          className={cn(CONTROL_CLASSES, 'py-12')}
          {...controlProps}
          {...inputProps}
        />
        {isPassword && (
          // The ::after layer widens the 20 px icon to a 44 px touch target
          <button
            type="button"
            aria-label={t(passwordVisible ? 'common.hidePassword' : 'common.showPassword')}
            aria-pressed={passwordVisible}
            aria-controls={fieldId}
            disabled={disabled}
            onClick={() => setPasswordVisible((visible) => !visible)}
            className="relative flex shrink-0 cursor-pointer rounded-sm text-icon-muted outline-none after:absolute after:-inset-12 focus-visible:shadow-focus-ring disabled:cursor-not-allowed"
          >
            {passwordVisible ?
              <EyeOffIcon size={20} />
            : <EyeIcon size={20} />}
          </button>
        )}
        {IconRight && (
          <IconRight
            size={20}
            className="text-icon-default"
          />
        )}
        {focusRing}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-8', disabled && 'opacity-45', className)}>
      <label
        htmlFor={fieldId}
        className="self-start text-label-xs text-secondary"
      >
        {label}
      </label>
      {box}
      {error ?
        <p
          id={errorId}
          className="flex items-center gap-4 text-label-meta text-danger"
        >
          <AlertCircleIcon
            size={16}
            className="text-icon-danger"
          />
          {error}
        </p>
      : helper && (
          <p
            id={helperId}
            className="text-label-meta text-muted"
          >
            {helper}
          </p>
        )
      }
    </div>
  );
}
