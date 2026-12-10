import { useId, useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { Button } from '../Button/Button';
import { ProductImage } from '../ProductImage/ProductImage';
import { Dialog, type DialogVariant } from './Dialog';

const VARIANTS = ['modal', 'panel'] as const;

const TRIGGER_LABELS = {
  modal: 'Картка товару',
  panel: 'Кошик',
} as const satisfies Record<DialogVariant, string>;

const CART_LINES = [
  { name: 'Маргарита', options: '30 см · традиційне', price: '249 ₴' },
  { name: 'Пепероні', options: '35 см · тонке · бурата', price: '429 ₴' },
  { name: 'Лимонад', options: '0,5 л', price: '69 ₴' },
];

function ProductContent({ titleId }: { titleId: string }) {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="px-16 pt-16 sm:w-1/2 sm:p-0">
        <ProductImage
          alt="Маргарита"
          ratio="4:3"
          className="sm:hidden"
        />
        <ProductImage
          alt="Маргарита"
          ratio="4:5"
          className="hidden rounded-none sm:flex"
        />
      </div>
      <div className="flex flex-col gap-20 px-16 pt-20 pb-24 sm:w-1/2 sm:p-24">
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
        <Button
          label="До кошика · 249 ₴"
          size="lg"
          full
        />
      </div>
    </div>
  );
}

function CartContent({ titleId }: { titleId: string }) {
  return (
    <>
      <div className="flex min-h-control-md items-center p-16 pr-48 pb-12 sm:px-24 sm:pt-24 sm:pr-48 sm:pb-20">
        <h2
          id={titleId}
          className="font-heading text-h3 text-primary"
        >
          Кошик
        </h2>
      </div>
      <ul className="flex flex-1 flex-col gap-16 px-16 pb-16 sm:px-24">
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
      <div className="flex flex-col gap-12 rounded-t-lg bg-surface-2 p-16 sm:px-24 sm:pt-20 sm:pb-24">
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

function DialogDemo({
  variant = 'modal',
  open: initialOpen = false,
  onClose,
}: {
  variant?: DialogVariant;
  open?: boolean;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(initialOpen);
  const titleId = useId();
  const Content = variant === 'modal' ? ProductContent : CartContent;

  return (
    <>
      <Button
        variant="outline"
        label={TRIGGER_LABELS[variant]}
        onClick={() => setOpen(true)}
      />
      <Dialog
        open={open}
        variant={variant}
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false);
          onClose?.();
        }}
      >
        <Content titleId={titleId} />
      </Dialog>
    </>
  );
}

const meta = preview.meta({
  title: 'Molecules/Dialog',
  component: Dialog,
  args: { variant: 'modal', open: false, onClose: fn(), 'aria-label': 'Діалог' },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    open: { control: 'boolean' },
  },
  render: ({ variant, open, onClose }) => (
    <DialogDemo
      key={`${variant ?? 'modal'}-${String(open)}`}
      variant={variant}
      open={open}
      onClose={onClose}
    />
  ),
});

export const Default = meta.story({});

export const Modal = meta.story({
  args: { variant: 'modal' },
});

export const Panel = meta.story({
  args: { variant: 'panel' },
});

export const Variants = meta.story({
  render: () => (
    <div className="flex gap-12">
      {VARIANTS.map((variant) => (
        <DialogDemo
          key={variant}
          variant={variant}
        />
      ))}
    </div>
  ),
});
