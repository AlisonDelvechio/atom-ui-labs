import { beforeAll } from 'vitest';

// Registers the built components, so the library must be compiled before the tests.
// Inside beforeAll because @stencil/vitest needs to patch customElements.define first.
beforeAll(async () => {
  // @ts-expect-error the build output has no type declarations
  await import('./dist/atom-ui/atom-ui.esm.js');
});
