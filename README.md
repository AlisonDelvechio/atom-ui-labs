# 🧬 Atom UI

**Atom UI** é uma biblioteca de Web Components desenvolvida com [Stencil.js](https://stenciljs.com/) e SCSS, focada em criar componentes modulares, responsivos e reutilizáveis para aplicações Web e Mobile.

Parte do monorepo [`atom-ui-labs`](https://github.com/AlisonDelvechio/atom-ui-labs), o projeto permite integração direta com frameworks como Angular, Vue ou até uso puro com HTML.

---

## 🚀 Instalação

Clone o repositório monorepo:

```bash
git clone https://github.com/AlisonDelvechio/atom-ui-labs.git
cd atom-ui-labs/atom-ui
```

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm start
```

---

## 🧱 Componentes disponíveis

### ✅ `atom-alert`

```html
<atom-alert
  status="warning"
  icon="warning"
  textcolor="text-yellow-700"
  strokeColor="stroke-yellow-200"
  iconColor="icon-yellow-600"
  device="web"
  [hasStatusIcon]="true"
  [hasCloseIcon]="true"
>
  Atenção: algo requer sua atenção.
</atom-alert>
```

### ✅ `menu-accordion`

```html
<menu-accordion heading="Menu de opções" device="web" expanded="true">
  <a class="accordion-item" href="/">
    <span>Home</span>
    <svg class="icon" viewBox="0 0 24 24"><path d="M10 17l5-5-5-5v10z"/></svg>
  </a>
</menu-accordion>
```

---

## ⚙️ Build

Para gerar a versão distribuível:

```bash
npm run build
```

Os arquivos serão gerados em `dist/`.

---

## 🌐 Uso em outro projeto

O pacote se chama `@alisondelvechio/atom-ui` e ainda não está publicado no npm. O nome `atom-ui` no registro público pertence a outra biblioteca, então **não** use `npm install atom-ui`. Por enquanto, gere o arquivo do pacote:

```bash
cd atom-ui-labs/atom-ui
npm install
npm run build
npm pack
```

E instale no outro projeto, ajustando o caminho:

```bash
npm install ../atom-ui-labs/atom-ui/alisondelvechio-atom-ui-0.0.1.tgz
```

Registre todos os componentes na entrada da aplicação (por exemplo, `main.ts`):

```ts
import { defineCustomElements } from '@alisondelvechio/atom-ui/loader';
defineCustomElements();
```

Ou importe só o componente que vai usar, que se registra sozinho:

```ts
import '@alisondelvechio/atom-ui/atom-button';
```

---

## 🌍 Deploy com Netlify

No projeto `demo-app-angular`, configure:

- **Build command**: definido em `netlify.toml`, que compila a biblioteca `atom-ui` antes da demo
- **Publish directory**: `dist/demo-app-angular/browser`
- Arquivo `_redirects` incluso para SPA

---

## 📦 Tecnologias

- Stencil.js
- SCSS (com `@use`)
- Web Components (encapsulados com `shadow DOM`)
- Integração Angular 19

---

## 📝 Licença

MIT ©Alison Delvechio
