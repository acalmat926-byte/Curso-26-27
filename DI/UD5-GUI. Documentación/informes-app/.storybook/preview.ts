import { definePreview } from '@storybook/angular-vite'

export default definePreview({
  addons: [],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});