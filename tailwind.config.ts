import type { Config } from 'tailwindcss';
import rawTokens from './build/tailwind/tokens.js';

// Вытаскивает чистые строки (#2c7a7b, 16px) из объектов Style Dictionary
function unwrap(obj: any): any {
  if (obj && typeof obj === 'object') {
    if ('$value' in obj) return obj.$value;
    if ('value' in obj) return obj.value;
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, unwrap(v)]));
  }
  return obj;
}

const tokens = unwrap(rawTokens);

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: tokens.color.surface,
        text: tokens.color.text,
        primary: tokens.color.primary,
        secondary: tokens.color.secondary,
        accent: tokens.color.accent,
        semantic: tokens.color.semantic,
      },
      spacing: tokens.space,
      borderRadius: tokens.radius,
      zIndex: tokens['z-index'],
      screens: tokens.breakpoint,
      transitionDuration: tokens.motion.duration,
      transitionTimingFunction: tokens.motion.easing,
    },
  },
  plugins: [],
} satisfies Config;