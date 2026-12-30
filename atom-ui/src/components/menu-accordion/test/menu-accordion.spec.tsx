import { newSpecPage } from '@stencil/core/testing';
import { MenuAccordion } from '../menu-accordion';

describe('menu-accordion', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [MenuAccordion],
      html: `<menu-accordion></menu-accordion>`,
    });
    expect(page.root).toEqualHtml(`
      <menu-accordion>
        <mock:shadow-root>
          <div class="accordion web">
            <button class="accordion-header">
              <span class="title"></span>
              <div class="icon-wrapper">
                <svg class="icon" height="16" viewBox="0 0 24 24" width="16">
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
