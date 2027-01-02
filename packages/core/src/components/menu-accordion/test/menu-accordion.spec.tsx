import { describe, expect, h, it, render } from '@stencil/vitest';

describe('menu-accordion', () => {
  it('renders', async () => {
    const { root } = await render(<menu-accordion></menu-accordion>);
    await expect(root).toEqualHtml(`
      <menu-accordion class="hydrated">
        <mock:shadow-root>
          <div class="accordion web">
            <button class="accordion-header">
              <span class="title"></span>
              <div class="icon-wrapper">
                <svg class="icon" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path>
                </svg>
              </div>
            </button>
            <div class="accordion-content collapsed">
              <div class="accordion-slot-wrapper">
                <slot></slot>
              </div>
            </div>
          </div>
        </mock:shadow-root>
      </menu-accordion>
    `);
  });
});
