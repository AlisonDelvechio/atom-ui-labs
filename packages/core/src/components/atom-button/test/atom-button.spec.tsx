import { describe, expect, h, it, render } from '@stencil/vitest';

describe('atom-button', () => {
  it('renders', async () => {
    const { root } = await render(<atom-button></atom-button>);
    await expect(root).toEqualHtml(`
      <atom-button class="hydrated">
        <mock:shadow-root>
          <button type="button" class="atom-button primary">
            <slot></slot>
          </button>
        </mock:shadow-root>
      </atom-button>
    `);
  });
});
