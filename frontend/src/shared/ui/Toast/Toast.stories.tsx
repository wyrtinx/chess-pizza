import { useId, useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { Toast, ToastProvider } from './Toast';
import { useToast, type ToastTone } from './use-toast';

const TONES = ['success', 'error', 'info'] as const;

const MESSAGES = {
  success: 'Додано в кошик',
  error: 'Не вдалося оформити замовлення',
  info: 'Код надіслано',
} satisfies Record<ToastTone, string>;

const meta = preview.meta({
  title: 'Molecules/Toast',
  component: Toast,
  args: { tone: 'success', message: MESSAGES.success, onClose: fn() },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
    message: { control: 'text' },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-16">
      {TONES.map((tone) => (
        <div
          key={tone}
          className="flex flex-wrap items-center gap-24"
        >
          <Toast
            tone={tone}
            message={MESSAGES[tone]}
          />
          <Toast
            tone={tone}
            message={MESSAGES[tone]}
            onClose={args.onClose}
          />
        </div>
      ))}
    </div>
  ),
});

function ToastButtons() {
  const toast = useToast();

  return (
    <div className="flex flex-wrap gap-12">
      {TONES.map((tone) => (
        <Button
          key={tone}
          label={tone}
          variant="secondary"
          onClick={() => toast.show({ tone, message: MESSAGES[tone] })}
        />
      ))}
    </div>
  );
}

function ToastTrigger() {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  return (
    <div className="flex flex-col items-start gap-24">
      <ToastButtons />
      <Button
        label="Відкрити діалог"
        onClick={() => setOpen(true)}
      />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby={titleId}
      >
        <div className="flex flex-col gap-20 px-16 pt-16 pb-24 sm:p-24">
          <h2
            id={titleId}
            className="font-heading text-h3 text-primary sm:pr-32"
          >
            Тости над діалогом
          </h2>
          <ToastButtons />
        </div>
      </Dialog>
    </div>
  );
}

export const WithProvider = meta.story({
  parameters: { layout: 'fullscreen' },
  render: () => (
    <ToastProvider>
      <div className="p-24">
        <ToastTrigger />
      </div>
    </ToastProvider>
  ),
});
