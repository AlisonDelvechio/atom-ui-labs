import { Component } from '@angular/core';

import { AtomButton, MenuAccordion } from '../../generated/index';

@Component({
  selector: 'test-valid',
  imports: [AtomButton, MenuAccordion],
  template: `
    <atom-button variant="secondary" (atomClick)="variant = $event.target.variant" />
    <menu-accordion heading="Menu" expanded />
    <menu-accordion heading="Menu" [expanded]="false" />
  `,
})
export class Valid {
  variant: AtomButton['variant'] = 'primary';
}
