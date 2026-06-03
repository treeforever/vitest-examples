// vitest.config.js
import { defineProject } from "file:///Users/mengqizhu/Development/vitest-examples/first-vitest-app/.yarn/__virtual__/vitest-virtual-70b8d146e5/4/.yarn/berry/cache/vitest-npm-0.34.6-48e1d6f80a-10c0.zip/node_modules/vitest/dist/config.js";
import { chromaticPlugin } from "file:///Users/mengqizhu/Development/vitest-examples/first-vitest-app/.yarn/__virtual__/@chromatic-com-vitest-virtual-b1a5dbaa59/4/.yarn/berry/cache/@chromatic-com-vitest-npm-0.0.10-de184ff15d-10c0.zip/node_modules/@chromatic-com/vitest/dist/plugin.js";
import { playwright } from "file:///Users/mengqizhu/Development/vitest-examples/first-vitest-app/.yarn/__virtual__/@vitest-browser-playwright-virtual-7822b10d8f/4/.yarn/berry/cache/@vitest-browser-playwright-npm-4.1.8-679c50e0da-10c0.zip/node_modules/@vitest/browser-playwright/dist/index.js";
var vitest_config_default = defineProject({
  plugins: [chromaticPlugin()],
  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [{ browser: "chromium" }]
    }
  }
});
export {
  vitest_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZXN0LmNvbmZpZy5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy9tZW5ncWl6aHUvRGV2ZWxvcG1lbnQvdml0ZXN0LWV4YW1wbGVzL2ZpcnN0LXZpdGVzdC1hcHBcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy9tZW5ncWl6aHUvRGV2ZWxvcG1lbnQvdml0ZXN0LWV4YW1wbGVzL2ZpcnN0LXZpdGVzdC1hcHAvdml0ZXN0LmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMvbWVuZ3Fpemh1L0RldmVsb3BtZW50L3ZpdGVzdC1leGFtcGxlcy9maXJzdC12aXRlc3QtYXBwL3ZpdGVzdC5jb25maWcuanNcIjtpbXBvcnQgeyBkZWZpbmVQcm9qZWN0IH0gZnJvbSAndml0ZXN0L2NvbmZpZyc7XG5pbXBvcnQgeyBjaHJvbWF0aWNQbHVnaW4gfSBmcm9tICdAY2hyb21hdGljLWNvbS92aXRlc3QvcGx1Z2luJztcbmltcG9ydCB7IHBsYXl3cmlnaHQgfSBmcm9tICdAdml0ZXN0L2Jyb3dzZXItcGxheXdyaWdodCc7XG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZVByb2plY3Qoe1xuICBwbHVnaW5zOiBbY2hyb21hdGljUGx1Z2luKCldLFxuXG4gIHRlc3Q6IHtcbiAgICBicm93c2VyOiB7XG4gICAgICBlbmFibGVkOiB0cnVlLFxuICAgICAgcHJvdmlkZXI6IHBsYXl3cmlnaHQoKSxcbiAgICAgIGhlYWRsZXNzOiB0cnVlLFxuICAgICAgaW5zdGFuY2VzOiBbeyBicm93c2VyOiAnY2hyb21pdW0nIH1dLFxuICAgIH0sXG4gIH0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBNlcsU0FBUyxxQkFBcUI7QUFDM1ksU0FBUyx1QkFBdUI7QUFDaEMsU0FBUyxrQkFBa0I7QUFFM0IsSUFBTyx3QkFBUSxjQUFjO0FBQUEsRUFDM0IsU0FBUyxDQUFDLGdCQUFnQixDQUFDO0FBQUEsRUFFM0IsTUFBTTtBQUFBLElBQ0osU0FBUztBQUFBLE1BQ1AsU0FBUztBQUFBLE1BQ1QsVUFBVSxXQUFXO0FBQUEsTUFDckIsVUFBVTtBQUFBLE1BQ1YsV0FBVyxDQUFDLEVBQUUsU0FBUyxXQUFXLENBQUM7QUFBQSxJQUNyQztBQUFBLEVBQ0Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
