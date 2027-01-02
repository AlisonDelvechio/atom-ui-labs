import { describe, expect, h, it, render } from '@stencil/vitest';

describe('atom-alert', () => {
  it('renders', async () => {
    const { root } = await render(<atom-alert></atom-alert>);
    await expect(root).toEqualHtml(`
      <atom-alert class="hydrated">
        <mock:shadow-root>
          <div class="alert alert--info">
            <svg viewBox="0 0 24 24" class="icon" width="24" height="24">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"></circle>
              <line x1="12" y1="10" x2="12" y2="16" stroke="currentColor" stroke-width="2"></line>
              <circle cx="12" cy="7" r="1" fill="currentColor"></circle>
            </svg>
            <div class="content">
              <slot></slot>
            </div>
          </div>
        </mock:shadow-root>
      </atom-alert>
    `);
  });
});
