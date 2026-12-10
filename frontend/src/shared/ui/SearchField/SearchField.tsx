import { useCallback, useRef, type ComponentProps } from 'react';

import { SearchIcon, XIcon } from '../../assets/icons';
import { useT } from '../../i18n';
import { cn } from '../../lib';

export interface SearchFieldProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'onChange' | 'children'
> {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function SearchField({
  value,
  onChange,
  onClear,
  className,
  disabled = false,
  ref,
  ...props
}: SearchFieldProps) {
  const t = useT();
  const inputRef = useRef<HTMLInputElement>(null);

  const setInputRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const handleClear = () => {
    onClear();
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        'relative flex w-full items-center gap-8 rounded-md border border-control bg-field px-16',
        disabled ? 'opacity-45' : 'hover:border-strong',
        className,
      )}
    >
      <SearchIcon
        size={20}
        className="text-icon-muted"
      />
      <input
        ref={setInputRef}
        type="search"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        aria-label={t('common.search')}
        className="peer min-w-0 flex-1 search-cancel-hidden bg-transparent py-12 text-body-s text-primary outline-none placeholder:text-muted disabled:cursor-not-allowed"
        {...props}
      />
      {value !== '' && (
        <button
          type="button"
          disabled={disabled}
          onClick={handleClear}
          aria-label={t('common.clearSearch')}
          className="relative flex shrink-0 rounded-full text-icon-muted outline-none after:absolute after:-inset-12 focus-visible:shadow-focus-ring disabled:cursor-not-allowed"
        >
          <XIcon size={20} />
        </button>
      )}
      {/* Ring follows the input only: focus-within would also light it for the clear button */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-md peer-focus-visible:shadow-focus-ring"
      />
    </div>
  );
}
