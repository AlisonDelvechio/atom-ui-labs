import { Component } from '@angular/core';

import { AtomButton } from '../../generated/index';

@Component({
  selector: 'test-invalid',
  imports: [AtomButton],
  template: `
    <atom-button variant="unknown" />
    <atom-button [label]="123" />
    <atom-button (atomClick)="save($event.detail)" />
    <atom-button unknownProp="a" [unknownProp]="1" />
  `,
})
export class Invalid {
  save(id: string) {
    return id;
  }
}
