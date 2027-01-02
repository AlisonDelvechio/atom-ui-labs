import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { AtomAlert } from '@alisondelvechio/atom-ui-angular';

@Component({
  selector: 'app-alert-doc',
  templateUrl: './alert-doc.component.html',
  styleUrls: ['./alert-doc.component.scss'],
  imports: [MatIconModule, AtomAlert],
})
export class AlertDocComponent {
  handleStencilClick() {
    console.log('Alerta clicado!');
  }
}
