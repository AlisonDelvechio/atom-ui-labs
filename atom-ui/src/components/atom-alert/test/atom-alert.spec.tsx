import { newSpecPage } from '@stencil/core/testing';
import { AtomAlert } from '../atom-alert';

describe('atom-alert', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [AtomAlert],
      html: `<atom-alert></atom-alert>`,
    });
    expect(page.root).toEqualHtml(`
      <atom-alert>
        <mock:shadow-root>
          <div class="alert alert--info">
            <svg class="icon" height="24" viewBox="0 0 24 24" width="24">
              <circle cx="12" cy="12" fill="none" r="10" stroke="currentColor" stroke-width="2"></circle>
              <line stroke="currentColor" stroke-width="2" x1="12" x2="12" y1="10" y2="16"></line>
              <circle cx="12" cy="7" fill="currentColor" r="1"></circle>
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
