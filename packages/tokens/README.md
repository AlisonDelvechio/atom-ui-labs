# Atom UI Tokens

Cores, espaçamentos, tipografia, raios, sombras e movimento do Atom UI. Os valores ficam em `src/`, no padrão [DTCG](https://www.designtokens.org/tr/2025.10/format/), e o [Style Dictionary](https://styledictionary.com/) gera:

- `dist/tokens.css`: as CSS custom properties e os temas claro e escuro
- `dist/index.js` e `dist/index.d.ts`: nomes e valores para JavaScript, com tipos

## Uso

O pacote ainda não está publicado no npm. Importe o CSS uma vez, na entrada da aplicação:

```ts
import '@alisondelvechio/atom-ui-tokens/tokens.css';
```

```css
.card {
  color: var(--atom-color-text);
  background: var(--atom-color-surface);
  padding: var(--atom-space-4);
  border-radius: var(--atom-radius-md);
}
```

As custom properties atravessam o Shadow DOM, então os componentes também as enxergam.

Os tipos `AtomToken` e `AtomThemeToken`, este para as cores por função, aceitam só nomes que existem:

```ts
import { themes, tokens, type AtomToken } from '@alisondelvechio/atom-ui-tokens';

const gap: AtomToken = '--atom-space-4';
tokens[gap]; // '1rem'
themes.dark['--atom-color-text']; // '#f9fafb'
```

`tokens` e `themes` trazem os valores padrão. Para acompanhar uma personalização feita no CSS, use `var(--atom-*)`.

## Temas

O tema segue o sistema. Para forçar um deles, use `data-theme` no `<html>`; para voltar a seguir o sistema, remova o atributo:

```html
<html data-theme="dark"></html>
```

- **App só com tema claro:** coloque `data-theme="light"` no `<html>`. Sem isso, as cores por função escurecem quando o sistema está no tema escuro.
- **Parte da página:** `data-theme` também funciona em outro elemento. Dê a ele `color` e `background` próprios, porque a cor do texto herdada já vem calculada do tema de fora.
- **Controles nativos:** cada tema define `color-scheme`, então campos e barras de rolagem do navegador acompanham.
- **Personalização:** as cores por função apontam para as de base. Mudar `--atom-color-blue-600` no `:root` muda também `--atom-color-primary` no tema claro. Para mudar uma cor por função nos dois temas, redefina-a no `:root`, depois de importar o CSS.

Nos componentes, use as cores por função. As de base não mudam com o tema.

## Nomes

O formato é `--atom-<categoria>-<variação>`, em inglês e minúsculas.

- **Cor:** família e tom, de 50 (mais claro) a 950 (mais escuro). São cores de base, sem função definida.
- **Cor por função:** o papel da cor, como `text` ou `surface`. `on-primary` é o que fica sobre `primary`.
- **Espaço:** o número vezes 0,25rem. `--atom-space-4` é 1rem.
- **Demais escalas:** `xs` a `3xl`, ou uma palavra que descreve o uso.

## Como mudar um token

Edite o JSON em `src/`, atualize a tabela correspondente abaixo e rode, na raiz:

```bash
pnpm --filter @alisondelvechio/atom-ui-tokens run test
```

Cada cor por função precisa estar em `src/theme/light.json` e em `src/theme/dark.json`, sempre apontando para uma cor de base.

O teste falha se as tabelas e os valores gerados divergirem, ou se um par de cores ficar abaixo do contraste AA. Em cores, `components` vai de 0 a 1 e `hex` repete a mesma cor; o teste também confere se os dois batem. Renomear ou remover um token quebra quem o usa.

## Referência

### Cor por função

Os valores são tons da tabela de cores de base: `gray-900` é `--atom-color-gray-900`.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--atom-color-background` | `white` | `gray-950` | Fundo da página |
| `--atom-color-surface` | `white` | `gray-900` | Cartões, campos e diálogos |
| `--atom-color-surface-muted` | `gray-100` | `gray-800` | Cabeçalhos, itens com o mouse em cima e controles desabilitados |
| `--atom-color-text` | `gray-900` | `gray-50` | Texto principal e ícones |
| `--atom-color-text-muted` | `gray-600` | `gray-400` | Ajuda, placeholder e texto desabilitado |
| `--atom-color-border` | `gray-300` | `gray-700` | Divisórias decorativas; clara demais para contornar um controle |
| `--atom-color-border-strong` | `gray-500` | `gray-400` | Contorno de controles, como campos |
| `--atom-color-focus-ring` | `blue-600` | `blue-400` | Contorno de foco do teclado |
| `--atom-color-primary` | `blue-600` | `blue-400` | Ação principal e estado selecionado |
| `--atom-color-primary-hover` | `blue-700` | `blue-300` | Ação principal com o mouse em cima |
| `--atom-color-on-primary` | `white` | `gray-950` | Texto e ícones sobre a ação principal |
| `--atom-color-secondary` | `gray-600` | `gray-300` | Ação secundária |
| `--atom-color-secondary-hover` | `gray-700` | `gray-200` | Ação secundária com o mouse em cima |
| `--atom-color-on-secondary` | `white` | `gray-950` | Texto e ícones sobre a ação secundária |
| `--atom-color-success-surface` | `green-50` | `green-950` | Fundo de mensagem de sucesso |
| `--atom-color-success-text` | `green-800` | `green-200` | Texto de mensagem de sucesso |
| `--atom-color-success-border` | `green-700` | `green-400` | Contorno e ícone de mensagem de sucesso |
| `--atom-color-error-surface` | `red-50` | `red-950` | Fundo de mensagem de erro |
| `--atom-color-error-text` | `red-800` | `red-200` | Texto de mensagem de erro |
| `--atom-color-error-border` | `red-700` | `red-400` | Contorno e ícone de mensagem de erro |
| `--atom-color-warning-surface` | `yellow-50` | `yellow-950` | Fundo de mensagem de aviso |
| `--atom-color-warning-text` | `yellow-800` | `yellow-200` | Texto de mensagem de aviso |
| `--atom-color-warning-border` | `yellow-700` | `yellow-400` | Contorno e ícone de mensagem de aviso |
| `--atom-color-info-surface` | `blue-50` | `blue-950` | Fundo de mensagem de informação |
| `--atom-color-info-text` | `blue-800` | `blue-200` | Texto de mensagem de informação |
| `--atom-color-info-border` | `blue-700` | `blue-400` | Contorno e ícone de mensagem de informação |

O teste em `test/themes.spec.ts` confere estes pares nos dois temas, com os mínimos da WCAG 2.2 AA:

- **4,5:1:** `text` e `text-muted` sobre `background`, `surface` e `surface-muted`; `on-primary` e `on-secondary` sobre a cor correspondente, também com o mouse em cima; o texto de cada mensagem sobre o fundo dela e os três fundos neutros; `text` sobre o fundo de cada mensagem.
- **3:1:** `border-strong`, `primary` e `secondary` sobre os três fundos neutros; `focus-ring` e o contorno de cada mensagem sobre os três fundos neutros e o fundo da mensagem.

`border` fica de fora por ser só decorativa.

### Cor de base

| Token | Valor |
|---|---|
| `--atom-color-white` | `#ffffff` |
| `--atom-color-black` | `#000000` |
| `--atom-color-gray-50` | `#f9fafb` |
| `--atom-color-gray-100` | `#f3f4f6` |
| `--atom-color-gray-200` | `#e5e7eb` |
| `--atom-color-gray-300` | `#d1d5db` |
| `--atom-color-gray-400` | `#9ca3af` |
| `--atom-color-gray-500` | `#6b7280` |
| `--atom-color-gray-600` | `#4b5563` |
| `--atom-color-gray-700` | `#374151` |
| `--atom-color-gray-800` | `#1f2937` |
| `--atom-color-gray-900` | `#111827` |
| `--atom-color-gray-950` | `#030712` |
| `--atom-color-blue-50` | `#eff6ff` |
| `--atom-color-blue-100` | `#dbeafe` |
| `--atom-color-blue-200` | `#bfdbfe` |
| `--atom-color-blue-300` | `#93c5fd` |
| `--atom-color-blue-400` | `#60a5fa` |
| `--atom-color-blue-500` | `#3b82f6` |
| `--atom-color-blue-600` | `#2563eb` |
| `--atom-color-blue-700` | `#1d4ed8` |
| `--atom-color-blue-800` | `#1e40af` |
| `--atom-color-blue-900` | `#1e3a8a` |
| `--atom-color-blue-950` | `#172554` |
| `--atom-color-green-50` | `#f0fdf4` |
| `--atom-color-green-100` | `#dcfce7` |
| `--atom-color-green-200` | `#bbf7d0` |
| `--atom-color-green-300` | `#86efac` |
| `--atom-color-green-400` | `#4ade80` |
| `--atom-color-green-500` | `#22c55e` |
| `--atom-color-green-600` | `#16a34a` |
| `--atom-color-green-700` | `#15803d` |
| `--atom-color-green-800` | `#166534` |
| `--atom-color-green-900` | `#14532d` |
| `--atom-color-green-950` | `#052e16` |
| `--atom-color-yellow-50` | `#fefce8` |
| `--atom-color-yellow-100` | `#fef9c3` |
| `--atom-color-yellow-200` | `#fef08a` |
| `--atom-color-yellow-300` | `#fde047` |
| `--atom-color-yellow-400` | `#facc15` |
| `--atom-color-yellow-500` | `#eab308` |
| `--atom-color-yellow-600` | `#ca8a04` |
| `--atom-color-yellow-700` | `#a16207` |
| `--atom-color-yellow-800` | `#854d0e` |
| `--atom-color-yellow-900` | `#713f12` |
| `--atom-color-yellow-950` | `#422006` |
| `--atom-color-red-50` | `#fef2f2` |
| `--atom-color-red-100` | `#fee2e2` |
| `--atom-color-red-200` | `#fecaca` |
| `--atom-color-red-300` | `#fca5a5` |
| `--atom-color-red-400` | `#f87171` |
| `--atom-color-red-500` | `#ef4444` |
| `--atom-color-red-600` | `#dc2626` |
| `--atom-color-red-700` | `#b91c1c` |
| `--atom-color-red-800` | `#991b1b` |
| `--atom-color-red-900` | `#7f1d1d` |
| `--atom-color-red-950` | `#450a0a` |

### Espaço

| Token | Valor |
|---|---|
| `--atom-space-0` | `0rem` |
| `--atom-space-1` | `0.25rem` |
| `--atom-space-2` | `0.5rem` |
| `--atom-space-3` | `0.75rem` |
| `--atom-space-4` | `1rem` |
| `--atom-space-5` | `1.25rem` |
| `--atom-space-6` | `1.5rem` |
| `--atom-space-8` | `2rem` |
| `--atom-space-10` | `2.5rem` |
| `--atom-space-12` | `3rem` |
| `--atom-space-16` | `4rem` |

### Tipografia

| Token | Valor |
|---|---|
| `--atom-font-family-base` | `system-ui, sans-serif` |
| `--atom-font-size-xs` | `0.75rem` |
| `--atom-font-size-sm` | `0.875rem` |
| `--atom-font-size-md` | `1rem` |
| `--atom-font-size-lg` | `1.125rem` |
| `--atom-font-size-xl` | `1.25rem` |
| `--atom-font-size-2xl` | `1.5rem` |
| `--atom-font-size-3xl` | `1.875rem` |
| `--atom-font-weight-regular` | `400` |
| `--atom-font-weight-medium` | `500` |
| `--atom-font-weight-semibold` | `600` |
| `--atom-font-weight-bold` | `700` |
| `--atom-line-height-tight` | `1.2` |
| `--atom-line-height-normal` | `1.5` |

### Raio

| Token | Valor |
|---|---|
| `--atom-radius-sm` | `4px` |
| `--atom-radius-md` | `8px` |
| `--atom-radius-lg` | `12px` |
| `--atom-radius-full` | `9999px` |

### Sombra

| Token | Valor |
|---|---|
| `--atom-shadow-sm` | `0px 1px 4px 0px rgb(0% 0% 0% / 0.2)` |
| `--atom-shadow-md` | `0px 4px 16px 0px rgb(0% 0% 0% / 0.2)` |
| `--atom-shadow-lg` | `0px 8px 32px 0px rgb(0% 0% 0% / 0.2)` |

### Movimento

| Token | Valor |
|---|---|
| `--atom-duration-fast` | `0.1s` |
| `--atom-duration-normal` | `0.2s` |
| `--atom-duration-slow` | `0.3s` |
| `--atom-easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| `--atom-easing-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--atom-easing-out` | `cubic-bezier(0, 0, 0.2, 1)` |

## Fora desta versão

O Style Dictionary ainda não cobre toda a versão 2025.10 do DTCG. Este pacote usa cor, dimensão, duração, família e peso de fonte, número, curva de animação e sombra, conferidos no CSS gerado. Ficaram de fora:

- Tokens compostos de tipografia, borda e transição: use os tokens simples.
- Arquivos `resolver` do DTCG: os temas ficam em `src/theme/`, um arquivo por tema, e o formato do CSS está em `style-dictionary.config.mjs`.
