import type { Preview } from '@storybook/react-vite';
import '../styles/globals.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'mindmetric-canvas',
      values: [
        { name: 'mindmetric-canvas', value: '#f8f9fa' },
        { name: 'surface-card', value: '#ffffff' },
        { name: 'dark-mode', value: '#0f172a' },
      ],
    },
    viewport: {
      viewports: {
        mobile375: { name: 'Mobile (375px)', styles: { width: '375px', height: '812px' } },
        tablet768: { name: 'Tablet (768px)', styles: { width: '768px', height: '1024px' } },
        desktop1440: { name: 'Desktop (1440px)', styles: { width: '1440px', height: '900px' } },
      },
    },
    a11y: {
      config: {
        rules: [{ id: 'color-contrast', enabled: true }],
      },
    },
  },
};

export default preview;