import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [RouterModule, FormsModule, MatIconModule],
})
export class HomeComponent {
  // Barra de busca
  search = '';
  components = [
    { name: 'Botão', path: '/button', description: 'Botão customizável do sistema' },
    { name: 'Alerta', path: '/alert', description: 'Componente de aviso/feedback visual' },
    {
      name: 'Menu Accordion',
      path: '/menu-accordion',
      description: 'Componente de aviso/feedback visual',
    },
  ];

  get filteredComponents() {
    return this.components.filter(c => c.name.toLowerCase().includes(this.search.toLowerCase()));
  }

  // Botao de copiar e colar
  cloneCode = 'git clone https://github.com/AlisonDelvechio/atom-ui-labs.git';

  buildCode = `cd atom-ui-labs
pnpm install
pnpm --filter "@alisondelvechio/atom-ui-angular..." run build`;

  packCode =
    'pnpm --filter "@alisondelvechio/atom-ui-angular..." exec pnpm pack --pack-destination /tmp';

  installCode =
    'npm install /tmp/alisondelvechio-atom-ui-0.0.1.tgz /tmp/alisondelvechio-atom-ui-angular-0.0.1.tgz';

  usageCode = `import { Component } from '@angular/core';
import { AtomButton } from '@alisondelvechio/atom-ui-angular';

@Component({
  selector: 'app-save',
  imports: [AtomButton],
  template: '<atom-button variant="secondary" (atomClick)="save()">Salvar</atom-button>',
})
export class SaveComponent {
  save() {}
}`;

  monorepoInstall = `"@alisondelvechio/atom-ui-angular": "workspace:*"`;

  copy(content: string) {
    navigator.clipboard
      .writeText(content)
      .then(() => {
        console.log('Copiado com sucesso!');
      })
      .catch(() => {
        console.error('Erro ao copiar');
      });
  }
}
