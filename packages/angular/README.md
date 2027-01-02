# @alisondelvechio/atom-ui-angular

Componentes do [Atom UI](https://github.com/AlisonDelvechio/atom-ui-labs) para Angular, com tipos de props e eventos conferidos nos templates. Exige Angular 22.

O código é gerado pelo build de `packages/core`, com o [output target oficial do Stencil](https://stenciljs.com/docs/angular), e compilado com o `@angular/build:library`. Não edite `generated/` nem `dist/`: mude o componente e compile de novo.

## Instalação

O pacote ainda não está no npm. Na raiz do repositório, compile e gere os arquivos dos dois pacotes:

```bash
pnpm --filter "@alisondelvechio/atom-ui-angular..." run build
pnpm --filter "@alisondelvechio/atom-ui-angular..." exec pnpm pack --pack-destination /tmp
```

No aplicativo, instale os dois juntos, porque o pacote Angular depende da biblioteca:

```bash
npm install /tmp/alisondelvechio-atom-ui-0.0.1.tgz /tmp/alisondelvechio-atom-ui-angular-0.0.1.tgz
```

## Uso

Importe só o que for usar. Cada componente é standalone e se registra sozinho, sem `defineCustomElements()` nem `CUSTOM_ELEMENTS_SCHEMA`:

```ts
import { Component } from '@angular/core';
import { AtomButton } from '@alisondelvechio/atom-ui-angular';

@Component({
  selector: 'app-save',
  imports: [AtomButton],
  template: '<atom-button variant="secondary" (atomClick)="save()">Salvar</atom-button>',
})
export class SaveComponent {
  save() {}
}
```

Props booleanas aceitam a forma de atributo, como em `<menu-accordion expanded>`. No Angular, `expanded="false"` vale `false`.

O build do aplicativo pode avisar `Ignoring this import because "rxjs" was marked as having no side effects`. O aviso vem do código gerado e não afeta o resultado.
