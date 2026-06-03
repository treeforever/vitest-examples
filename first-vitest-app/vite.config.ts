/// <reference types="vitest" />

// Configure Vitest (https://vitest.dev/config/)

import { defineProject } from 'vitest/config';
import { chromaticPlugin } from '@chromatic-com/vitest/plugin';

export default defineProject({
    plugins: [chromaticPlugin()],
  test: {
    /* for example, use global to avoid globals imports (describe, test, expect): */
    // globals: true,
  },
})