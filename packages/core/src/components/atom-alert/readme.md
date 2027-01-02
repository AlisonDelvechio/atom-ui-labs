# atom-alert



<!-- Auto Generated Below -->


## Properties

| Property        | Attribute       | Description                                                     | Type                                          | Default     |
| --------------- | --------------- | --------------------------------------------------------------- | --------------------------------------------- | ----------- |
| `device`        | `device`        | Define a largura e a altura do alerta                           | `"mobile" \| "web"`                           | `'web'`     |
| `hasCloseIcon`  | `hascloseicon`  | Exibe o botão de fechar                                         | `boolean`                                     | `false`     |
| `hasStatusIcon` | `hasstatusicon` | Exibe o ícone antes do conteúdo                                 | `boolean`                                     | `true`      |
| `icon`          | `icon`          | Ícone exibido antes do conteúdo                                 | `"check" \| "error" \| "info" \| "warning"`   | `'info'`    |
| `iconColor`     | `iconcolor`     | Classe de cor dos ícones, como `icon-red-600`                   | `string \| undefined`                         | `undefined` |
| `status`        | `status`        | Define as cores de fundo e de borda                             | `"error" \| "info" \| "success" \| "warning"` | `'info'`    |
| `strokeColor`   | `strokecolor`   | Classe de cor da borda esquerda, como `stroke-red-200`          | `string \| undefined`                         | `undefined` |
| `text`          | `text`          | Texto do alerta; quando informado, substitui o conteúdo do slot | `string \| undefined`                         | `undefined` |
| `textColor`     | `textcolor`     | Classe de cor do texto, como `text-red-700`                     | `string \| undefined`                         | `undefined` |


## Events

| Event       | Description                                 | Type                |
| ----------- | ------------------------------------------- | ------------------- |
| `atomClick` | Evento emitido ao clicar no botão de fechar | `CustomEvent<void>` |


## Slots

| Slot | Description                                               |
| ---- | --------------------------------------------------------- |
|      | Conteúdo do alerta, exibido quando `text` não é informado |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
