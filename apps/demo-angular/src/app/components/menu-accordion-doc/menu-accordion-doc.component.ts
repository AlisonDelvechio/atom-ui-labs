import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MenuAccordion } from '@alisondelvechio/atom-ui-angular';

@Component({
  selector: 'app-menu-acordion-doc',
  templateUrl: './menu-accordion-doc.component.html',
  styleUrls: ['./menu-accordion-doc.component.scss'],
  imports: [MatIconModule, MenuAccordion],
})
export class MenuAccordionDocComponent {
  handleStencilClick() {
    console.log('Botão clicado!');
  }
}
