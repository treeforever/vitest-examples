import { defineProject } from 'vitest/config';
import { chromaticPlugin } from '@chromatic-com/vitest/plugin';
import { playwright } from '@vitest/browser-playwright';

export default defineProject({
  plugins: [chromaticPlugin()],

  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [{ browser: 'chromium' }],
    },
  },
});
