# @alisondelvechio/atom-ui-vue

Componentes do [Atom UI](../../README.md) para Vue 3, com tipos de props e eventos. Exige Vue 3.4.38 ou superior.

O código é gerado pelo build de `packages/core`, com o [output target oficial do Stencil](https://stenciljs.com/docs/vue). Não edite `generated/` nem `dist/`: mude o componente e compile de novo.

## Instalação

O pacote ainda não está no npm. Na raiz do repositório, compile e gere os arquivos dos dois pacotes:

```bash
pnpm --filter "@alisondelvechio/atom-ui-vue..." run build
pnpm --filter "@alisondelvechio/atom-ui-vue..." exec pnpm pack --pack-destination /tmp
```

No aplicativo, instale os dois juntos, porque o pacote Vue depende da biblioteca:

```bash
npm install /tmp/alisondelvechio-atom-ui-0.0.1.tgz /tmp/alisondelvechio-atom-ui-vue-0.0.1.tgz
```

## Uso

Importe só o que for usar. Cada componente se registra sozinho, sem plugin nem `isCustomElement`:

```vue
<script setup lang="ts">
import { AtomButton } from '@alisondelvechio/atom-ui-vue';

function save() {}
</script>

<template>
  <AtomButton variant="secondary" @atom-click="save">Salvar</AtomButton>
</template>
```
