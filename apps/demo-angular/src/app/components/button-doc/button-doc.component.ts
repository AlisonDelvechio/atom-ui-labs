import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { AtomButton } from '@alisondelvechio/atom-ui-angular';

@Component({
  selector: 'app-button-doc',
  templateUrl: './button-doc.component.html',
  styleUrls: ['./button-doc.component.scss'],
  imports: [MatIconModule, AtomButton],
})
export class ButtonDocComponent {
  handleStencilClick() {
    console.log('Botão clicado!');
  }
}
