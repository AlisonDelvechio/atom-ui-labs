import { expect } from '@playwright/test';
import { createConfig, matchers } from '@stencil/playwright';

expect.extend(matchers);

export default createConfig({
  testDir: './src',
  forbidOnly: !!process.env.CI,
  // The default is 0.0.0.0, the address the server binds to, where the components do not load.
  use: { baseURL: 'http://localhost:3333', browserName: 'chromium' },
  webServer: {
    // Serves the existing build. The default command would replace dist/ with a development build.
    command: 'stencil serve --no-open --root www',
    // The default /ping route only answers while Stencil is building in watch mode.
    url: 'http://localhost:3333/build/atom-ui.esm.js',
    timeout: 15_000,
  },
});
