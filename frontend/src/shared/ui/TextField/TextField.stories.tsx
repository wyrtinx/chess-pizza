import preview from '#.storybook/preview';

import { MailIcon, PhoneIcon, SearchIcon, XIcon } from '../../assets/icons';
import { TextField } from './TextField';

const TYPES = ['text', 'password', 'textarea'] as const;
const STATES = ['default', 'filled', 'error', 'disabled'] as const;
const ICONS = {
  none: undefined,
  search: SearchIcon,
  mail: MailIcon,
  phone: PhoneIcon,
  x: XIcon,
};

const LABEL = 'назва поля';
const PLACEHOLDER = 'Підказка в полі';
const VALUE = 'Введене значення';
const ERROR = 'Текст помилки';
const HELPER = 'Допоміжний текст';

const meta = preview.meta({
  title: 'Molecules/TextField',
  component: TextField,
  args: {
    label: LABEL,
    placeholder: PLACEHOLDER,
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    multiline: { control: 'boolean' },
    placeholder: { control: 'text' },
    helper: { control: 'text' },
    error: { control: 'text' },
    type: { control: 'inline-radio', options: ['text', 'password', 'email', 'tel'] },
    icon: { control: 'select', options: Object.keys(ICONS), mapping: ICONS },
    iconRight: { control: 'select', options: Object.keys(ICONS), mapping: ICONS },
    disabled: { control: 'boolean' },
  },
});

export const Default = meta.story({});

export const Multiline = meta.story({
  args: { multiline: true },
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-32">
      {TYPES.map((type) => (
        <div
          key={type}
          className="grid grid-cols-4 items-start gap-24"
        >
          {STATES.map((state) => {
            const shared = {
              label: LABEL,
              placeholder: PLACEHOLDER,
              defaultValue: state === 'filled' || state === 'error' ? VALUE : undefined,
              error: state === 'error' ? ERROR : undefined,
              disabled: state === 'disabled',
            };

            return type === 'textarea' ?
                <TextField
                  key={state}
                  multiline
                  {...shared}
                />
              : <TextField
                  key={state}
                  type={type}
                  {...shared}
                />;
          })}
        </div>
      ))}
      <div className="grid grid-cols-4 items-start gap-24">
        <TextField
          label={LABEL}
          placeholder={PLACEHOLDER}
          helper={HELPER}
        />
        <TextField
          label={LABEL}
          placeholder={PLACEHOLDER}
          icon={SearchIcon}
        />
        <TextField
          label={LABEL}
          defaultValue={VALUE}
          iconRight={XIcon}
        />
        <TextField
          label={LABEL}
          defaultValue={VALUE}
          icon={MailIcon}
          helper={HELPER}
          error={ERROR}
        />
      </div>
    </div>
  ),
});
