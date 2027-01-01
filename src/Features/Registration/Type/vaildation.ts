import { z } from 'zod';
import { loadEventData } from '../../../Data/eventStorage';
import eventData from '../../../Data/EventData.json';

const phoneError = 'Enter a valid phone number with 7–15 digits.';

const personName = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .min(2, `${label} must be between 2 and 50 characters.`)
    .max(50, `${label} must be between 2 and 50 characters.`)
    .regex(
      /^(?=.*\p{L})[\p{L}\p{M} '’-]+$/u,
      'Use letters, spaces, apostrophes, or hyphens only.',
    );

export const vaildation = z
  .object({
    firstName: personName('First name'),
    lastName: personName('Last name'),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required.')
      .max(254, 'Email must not exceed 254 characters.')
      .pipe(z.email('Enter a valid email address.')),
    phone: z
      .string()
      .trim()
      .min(1, 'Phone number is required.')
      .regex(/^\+?[\d\s()-]+$/, phoneError)
      .refine((v) => /^\d{7,15}$/.test(v.replace(/\D/g, '')), phoneError),
    company: z
      .string()
      .trim()
      .max(100, 'Company name must not exceed 100 characters.')
      .refine((v) => v.length !== 1, 'Company name must be at least 2 characters.'),

    ticketType: z
      .string({ error: 'Please select a ticket type.' })
      .min(1, 'Please select a ticket type.')
      .refine(
        (id) => !id || loadEventData().ticketTypes.some((t) => String(t.id) === id),
        'Please select a valid ticket type.',
      ),

    workshops: z.array(z.string()).superRefine((idselect, context) => {
      const all = loadEventData().workshops;
      const selected = idselect.map((id) => all.find((w) => String(w.id) === id));

      if (new Set(idselect).size !== idselect.length || selected.some((w) => !w)) {
        context.addIssue({
          code: 'custom',
          message: 'One or more selected workshops are invalid.',
        });
      } else if (selected.some((w) => w!.availableSeats === 0)) {
        context.addIssue({
          code: 'custom',
          message:
            'This workshop is no longer available. Please choose another workshop.',
        });
      }
    }),

    dietary: z
      .string({ error: 'Please select a dietary preference.' })
      .min(1, 'Please select a dietary preference.')
      .refine(
        (d) => !d || eventData.dietaryOptions.includes(d),
        'Please select a valid dietary preference.',
      ),

    dietaryDetails: z.string().trim(),

    acceptTerms: z
      .boolean()
      .refine((a) => a === true, 'You must accept the terms and conditions to continue.'),
  })
  .refine((d) => d.dietary !== 'Other' || d.dietaryDetails !== '', {
    path: ['dietaryDetails'],
    message: 'Please describe your dietary preference.',
    when: () => true,
  })
  .refine(
    (d) =>
      d.dietary !== 'Other' ||
      !d.dietaryDetails ||
      (d.dietaryDetails.length >= 3 && d.dietaryDetails.length <= 200),
    {
      path: ['dietaryDetails'],
      message: 'Please enter between 3 and 200 characters.',
      when: () => true,
    },
  );

export type FormValues = z.infer<typeof vaildation>;
