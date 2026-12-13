// oxlint-disable jsx-a11y/prefer-tag-over-role -- APG select-only combobox: a native <select> cannot render the Figma DropdownMenu
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ComponentType,
  type KeyboardEvent,
  type Ref,
} from 'react';

import {
  AlertCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  type IconProps,
} from '../../assets/icons';
import { cn } from '../../lib';
import { StatusDot } from '../StatusDot/StatusDot';

export type SelectFieldSize = 'md' | 'sm';

export interface SelectFieldOption<T extends string = string> {
  value: T;
  label: string;
  shortLabel?: string;
}

export interface SelectFieldProps<T extends string = string> extends Omit<
  ComponentProps<'button'>,
  'value' | 'defaultValue' | 'onChange' | 'children' | 'type'
> {
  label: string;
  value?: T;
  options: readonly SelectFieldOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  icon?: ComponentType<IconProps>;
  size?: SelectFieldSize;
  hideLabel?: boolean;
  defaultOpen?: boolean;
}

const sizeClasses = {
  md: 'py-12 text-body-m',
  sm: 'py-8 text-body-s',
} satisfies Record<SelectFieldSize, string>;

const PAGE_STEP = 10;
const TYPEAHEAD_RESET_MS = 500;

function findByTypeahead(labels: readonly string[], search: string, start: number) {
  const ordered = labels.map((_, offset) => (start + offset) % labels.length);
  const startsWith = (query: string) =>
    ordered.find((index) => labels[index]?.toLowerCase().startsWith(query));
  const isSameLetter = search.split('').every((letter) => letter === search[0]);

  return startsWith(search) ?? (isSameLetter ? startsWith(search.slice(0, 1)) : undefined);
}

export function SelectField<T extends string = string>({
  label,
  value,
  options,
  onChange,
  placeholder,
  helper,
  error,
  icon: Icon,
  size = 'md',
  hideLabel = false,
  defaultOpen = false,
  disabled = false,
  className,
  id,
  style,
  onClick,
  onKeyDown,
  onKeyUp,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectFieldProps<T>) {
  const fallbackId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ search: '', timeout: 0 });

  const selectedIndex = options.findIndex((option) => option.value === value);
  const [open, setOpen] = useState(defaultOpen);
  const [activeIndex, setActiveIndex] = useState(Math.max(selectedIndex, 0));
  const [keyboardActive, setKeyboardActive] = useState(false);

  const fieldId = id ?? fallbackId;
  const labelId = `${fieldId}-label`;
  const listboxId = `${fieldId}-listbox`;
  const helperId = `${fieldId}-helper`;
  const errorId = `${fieldId}-error`;
  const optionId = (index: number) => `${fieldId}-option-${index}`;
  const anchorName = `--select-${fieldId.replace(/[^\w-]/g, '')}`;
  const hint =
    error ? errorId
    : helper ? helperId
    : undefined;

  const selected = options[selectedIndex];
  const lastIndex = options.length - 1;
  const ChevronIcon = open ? ChevronUpIcon : ChevronDownIcon;

  useEffect(() => {
    const listbox = listboxRef.current;
    if (!listbox || listbox.matches(':popover-open') === open) return;

    if (open) listbox.showPopover();
    else listbox.hidePopover();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    listboxRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [open]);

  const openAt = (index: number) => {
    setActiveIndex(Math.min(Math.max(index, 0), lastIndex));
    setOpen(true);
  };

  const select = (index: number) => {
    const option = options[index];
    if (option && option.value !== value) onChange(option.value);
    setOpen(false);
  };

  const moveByTypeahead = (letter: string) => {
    const state = typeahead.current;
    window.clearTimeout(state.timeout);
    state.search += letter.toLowerCase();
    state.timeout = window.setTimeout(() => {
      state.search = '';
    }, TYPEAHEAD_RESET_MS);

    const match = findByTypeahead(
      options.map((option) => option.label),
      state.search,
      (open ? activeIndex : Math.max(selectedIndex, 0)) + 1,
    );
    if (match !== undefined) openAt(match);
    else if (!open) openAt(Math.max(selectedIndex, 0));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || options.length === 0) return;

    const { key, altKey, ctrlKey, metaKey } = event;
    const isPrintable = key.length === 1 && key !== ' ' && !altKey && !ctrlKey && !metaKey;

    if (isPrintable) {
      event.preventDefault();
      setKeyboardActive(true);
      moveByTypeahead(key);
      return;
    }

    if (!open) {
      const openIndex: Partial<Record<string, number>> = {
        ArrowDown: Math.max(selectedIndex, 0),
        Enter: Math.max(selectedIndex, 0),
        ' ': Math.max(selectedIndex, 0),
        ArrowUp: 0,
        Home: 0,
        End: lastIndex,
      };
      const index = openIndex[key];
      if (index === undefined) return;

      event.preventDefault();
      setKeyboardActive(true);
      openAt(index);
      return;
    }

    if (key === 'Tab') {
      select(activeIndex);
      return;
    }

    const nextIndex: Partial<Record<string, number>> = {
      ArrowDown: activeIndex + 1,
      ArrowUp: activeIndex - 1,
      Home: 0,
      End: lastIndex,
      PageDown: activeIndex + PAGE_STEP,
      PageUp: activeIndex - PAGE_STEP,
    };

    if (key === 'Enter' || key === ' ' || (key === 'ArrowUp' && altKey)) {
      select(activeIndex);
    } else if (key === 'Escape') {
      setOpen(false);
    } else if (nextIndex[key] !== undefined) {
      setKeyboardActive(true);
      openAt(nextIndex[key]);
    } else {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div
      ref={rootRef}
      className={cn('flex flex-col gap-8', disabled && 'opacity-45', className)}
    >
      <label
        id={labelId}
        htmlFor={fieldId}
        className={cn('self-start text-label-xs text-secondary', hideLabel && 'sr-only')}
      >
        {label}
      </label>
      <button
        type="button"
        role="combobox"
        id={fieldId}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-expanded={open}
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={[hint, describedBy].filter(Boolean).join(' ') || undefined}
        style={{ anchorName, ...style }}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;

          setKeyboardActive(false);
          if (open) setOpen(false);
          else openAt(Math.max(selectedIndex, 0));
        }}
        onKeyDown={handleKeyDown}
        onKeyUp={(event) => {
          onKeyUp?.(event);
          if (event.key === ' ') event.preventDefault();
        }}
        className={cn(
          'flex items-center gap-8 rounded-md border bg-field px-16 text-start outline-none focus-visible:shadow-focus-ring disabled:cursor-not-allowed',
          sizeClasses[size],
          open ? 'border-focus'
          : error ? 'border-danger'
          : 'border-control',
          !open && !error && !disabled && 'hover:border-strong',
        )}
        {...props}
      >
        {Icon && (
          <Icon
            size={20}
            className="text-icon-default"
          />
        )}
        <span className={cn('min-w-0 flex-1 truncate', selected ? 'text-primary' : 'text-muted')}>
          {selected?.shortLabel ?
            <>
              <span className="sm:hidden">{selected.shortLabel}</span>
              <span className="max-sm:hidden">{selected.label}</span>
            </>
          : (selected?.label ?? placeholder)}
        </span>
        <ChevronIcon
          size={20}
          className="text-icon-default"
        />
      </button>
      <DropdownMenu
        ref={listboxRef}
        id={listboxId}
        labelId={labelId}
        anchorName={anchorName}
      >
        {options.map((option, index) => (
          <MenuItem
            key={option.value}
            id={optionId(index)}
            label={option.label}
            selected={index === selectedIndex}
            active={index === activeIndex}
            focused={keyboardActive && index === activeIndex}
            onPointerMove={() => {
              setKeyboardActive(false);
              setActiveIndex(index);
            }}
            onSelect={() => select(index)}
          />
        ))}
      </DropdownMenu>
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

interface DropdownMenuProps {
  ref: Ref<HTMLDivElement>;
  id: string;
  labelId: string;
  anchorName: string;
  children: ComponentProps<'div'>['children'];
}

function DropdownMenu({ ref, id, labelId, anchorName, children }: DropdownMenuProps) {
  return (
    <div
      ref={ref}
      id={id}
      role="listbox"
      tabIndex={-1}
      popover="manual"
      aria-labelledby={labelId}
      style={{ positionAnchor: anchorName }}
      // Keeps DOM focus on the combobox while an option is clicked
      onMouseDown={(event) => event.preventDefault()}
      className="m-0 mt-8 anchored-below animate-pop flex-col gap-2 overflow-y-auto overscroll-contain rounded-md border border-control bg-field p-8 text-body shadow-m open:flex"
    >
      {children}
    </div>
  );
}

interface MenuItemProps {
  id: string;
  label: string;
  selected: boolean;
  active: boolean;
  focused: boolean;
  onPointerMove: () => void;
  onSelect: () => void;
}

function MenuItem({
  id,
  label,
  selected,
  active,
  focused,
  onPointerMove,
  onSelect,
}: MenuItemProps) {
  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events -- keys are handled on the combobox (aria-activedescendant)
    <div
      id={id}
      role="option"
      tabIndex={-1}
      aria-selected={active}
      onPointerMove={onPointerMove}
      onClick={onSelect}
      className={cn(
        'flex shrink-0 cursor-pointer items-center gap-12 rounded-md px-16 py-12 text-label-nav',
        selected ? 'bg-accent-tint text-accent' : 'text-body hover:bg-hover',
        focused && 'relative z-10 shadow-focus-ring',
      )}
    >
      <StatusDot tone={selected ? 'accent' : 'neutral'} />
      <span className="min-w-0 flex-1">{label}</span>
    </div>
  );
}
