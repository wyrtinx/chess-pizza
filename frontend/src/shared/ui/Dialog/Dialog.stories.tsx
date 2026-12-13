import { useId, useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { cn } from '../../lib';
import { Button } from '../Button/Button';
import { ProductImage } from '../ProductImage/ProductImage';
import { Dialog, type DialogSize, type DialogVariant } from './Dialog';

const VARIANTS = ['modal', 'panel'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

const CART_LINES = [
  { name: 'Маргарита', options: '30 см · традиційне', price: '249 ₴' },
  { name: 'Пепероні', options: '35 см · тонке · бурата', price: '429 ₴' },
  { name: 'Лимонад', options: '0,5 л', price: '69 ₴' },
];

interface ContentProps {
  titleId: string;
  showClose: boolean;
  onClose: () => void;
}

function ProductContent({ titleId }: ContentProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
      <ProductImage
        alt="Маргарита"
        ratio="4:5"
        className="hidden rounded-none sm:flex sm:w-1/2"
      />
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col gap-20 overflow-y-auto px-16 pt-16 pb-24 sm:p-24 sm:pb-16">
          <ProductImage
            alt="Маргарита"
            ratio="4:3"
            className="sm:hidden"
          />
          <div className="flex flex-col gap-12">
            <h2
              id={titleId}
              className="font-heading text-h3 text-primary sm:pr-32"
            >
              Маргарита
            </h2>
            <p className="text-body-s text-secondary">
              Томатний соус, моцарела, свіжий базилік і оливкова олія на тонкому тісті.
            </p>
          </div>
        </div>
        <div className="shrink-0 border-t border-subtle px-16 pt-12 pb-16 sm:px-24 sm:pt-16 sm:pb-24">
          <Button
            label="До кошика · 249 ₴"
            size="lg"
            full
          />
        </div>
      </div>
    </div>
  );
}

function ConfirmContent({ titleId, showClose, onClose }: ContentProps) {
  return (
    <div className="flex flex-col gap-20 px-16 pt-16 pb-24 sm:p-24">
      <div className="flex flex-col gap-12">
        <h2
          id={titleId}
          className={cn('font-heading text-h3 text-primary', showClose && 'sm:pr-32')}
        >
          Очистити кошик?
        </h2>
        <p className="text-body-s text-secondary">
          Усі позиції буде видалено. Цю дію не можна скасувати.
        </p>
      </div>
      <div className="flex justify-end gap-12">
        <Button
          variant="outline"
          label="Скасувати"
          onClick={onClose}
        />
        <Button
          variant="dangerSolid"
          label="Очистити"
          onClick={onClose}
        />
      </div>
    </div>
  );
}

function CartContent({ titleId, showClose }: ContentProps) {
  return (
    <>
      <div
        className={cn(
          'flex min-h-control-md shrink-0 items-center p-16 pb-12 sm:px-24 sm:pt-24 sm:pb-20',
          showClose && 'pr-48 sm:pr-48',
        )}
      >
        <h2
          id={titleId}
          className="font-heading text-h3 text-primary"
        >
          Кошик
        </h2>
      </div>
      <ul className="flex min-h-0 flex-1 flex-col gap-16 overflow-y-auto px-16 pb-16 sm:px-24">
        {CART_LINES.map((line) => (
          <li
            key={line.name}
            className="flex items-start justify-between gap-12"
          >
            <div className="flex flex-col gap-4">
              <span className="text-title-m text-primary">{line.name}</span>
              <span className="text-body-xs text-muted">{line.options}</span>
            </div>
            <span className="font-heading text-label-number text-primary">{line.price}</span>
          </li>
        ))}
      </ul>
      <div className="flex shrink-0 flex-col gap-12 rounded-t-lg bg-surface-2 p-16 sm:px-24 sm:pt-20 sm:pb-24">
        <div className="flex justify-between text-title-m text-primary">
          <span>Разом</span>
          <span>747 ₴</span>
        </div>
        <Button
          label="Оформити"
          size="lg"
          full
        />
      </div>
    </>
  );
}

interface DialogDemoProps {
  variant?: DialogVariant;
  size?: DialogSize;
  showClose?: boolean;
  open?: boolean;
  onClose?: () => void;
}

function DialogDemo({
  variant = 'modal',
  size = 'sm',
  showClose = true,
  open: initialOpen = false,
  onClose,
}: DialogDemoProps) {
  const [open, setOpen] = useState(initialOpen);
  const titleId = useId();
  const close = () => {
    setOpen(false);
    onClose?.();
  };
  const Content =
    variant === 'panel' ? CartContent
    : size === 'lg' ? ProductContent
    : ConfirmContent;

  return (
    <>
      <Button
        variant="outline"
        label={variant === 'panel' ? 'Кошик' : `Modal ${size}${showClose ? '' : ' · без ✕'}`}
        onClick={() => setOpen(true)}
      />
      <Dialog
        open={open}
        variant={variant}
        size={size}
        showClose={showClose}
        aria-labelledby={titleId}
        onClose={close}
      >
        <Content
          titleId={titleId}
          showClose={showClose}
          onClose={close}
        />
      </Dialog>
    </>
  );
}

const meta = preview.meta({
  title: 'Molecules/Dialog',
  component: Dialog,
  args: {
    variant: 'modal',
    size: 'sm',
    showClose: true,
    open: false,
    onClose: fn(),
    'aria-label': 'Діалог',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: SIZES },
    showClose: { control: 'boolean' },
    open: { control: 'boolean' },
  },
  render: ({ variant, size, showClose, open, onClose }) => (
    <DialogDemo
      key={`${variant ?? 'modal'}-${size ?? 'sm'}-${String(showClose)}-${String(open)}`}
      variant={variant}
      size={size}
      showClose={showClose}
      open={open}
      onClose={onClose}
    />
  ),
});

export const Default = meta.story({});

export const Modal = meta.story({
  args: { variant: 'modal', size: 'lg' },
});

export const Panel = meta.story({
  args: { variant: 'panel' },
});

export const WithoutClose = meta.story({
  args: { variant: 'modal', size: 'sm', showClose: false },
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-12">
      {SIZES.map((size) => (
        <DialogDemo
          key={size}
          variant="modal"
          size={size}
        />
      ))}
      <DialogDemo variant="panel" />
      <DialogDemo
        variant="modal"
        size="sm"
        showClose={false}
      />
    </div>
  ),
});
