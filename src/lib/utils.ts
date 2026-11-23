import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'seed-xs',
            'seed-sm',
            'seed-md',
            'seed-lg',
            'seed-xl',
            'seed-2xl',
            'seed-3xl',
            'seed-4xl',
          ],
        },
      ],
      'text-color': [
        {
          text: [
            'seed-text-primary',
            'seed-text-secondary',
            'seed-text-tertiary',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
