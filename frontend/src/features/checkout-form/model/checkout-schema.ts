import { z } from 'zod';

import { normalizePhone } from '@/shared/lib';

// Zod probes eval() for its JIT, which our Content-Security-Policy blocks and reports
z.config({ jitless: true });

const HOUSE_NUMBER = /\d/;

export const checkoutSchema = z
  .object({
    fulfillment: z.enum(['DELIVERY', 'PICKUP']),
    name: z.string().trim().min(2).max(100),
    phone: z.string().refine((value) => normalizePhone(value) !== null),
    address: z.string().trim(),
    pizzeriaId: z.string(),
    comment: z.string().trim().max(500),
  })
  .superRefine((values, ctx) => {
    if (values.fulfillment === 'DELIVERY') {
      if (values.address.length < 5 || !HOUSE_NUMBER.test(values.address)) {
        ctx.addIssue({ code: 'custom', path: ['address'], message: 'address' });
      }
    } else if (!values.pizzeriaId) {
      ctx.addIssue({ code: 'custom', path: ['pizzeriaId'], message: 'pizzeriaId' });
    }
  });

export type CheckoutValues = z.input<typeof checkoutSchema>;
export type CheckoutField = keyof CheckoutValues;
export type Fulfillment = CheckoutValues['fulfillment'];

export const checkoutDefaults: CheckoutValues = {
  fulfillment: 'DELIVERY',
  name: '',
  phone: '',
  address: '',
  pizzeriaId: '',
  comment: '',
};
