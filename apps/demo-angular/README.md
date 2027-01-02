# Demo Angular

Site de demonstração do [Atom UI](../../README.md) em Angular 22, publicado no Netlify. Usa os componentes pelo pacote [`@alisondelvechio/atom-ui-angular`](../../packages/angular/README.md).

Rode na raiz do repositório:

```bash
pnpm install
pnpm build
pnpm start:demo
```

A demo abre em `http://localhost:4200/`. Depois de mudar um componente, rode `pnpm build` de novo.

O build gera as páginas em HTML estático, em `dist/demo-app-angular/browser`. Os componentes do Atom UI são desenhados só no navegador.
