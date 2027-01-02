import { angularOutputTarget } from '@stencil/angular-output-target';
import { Config } from '@stencil/core';
import { sass } from '@stencil/sass';
import { vueOutputTarget } from '@stencil/vue-output-target';

export const config: Config = {
  namespace: 'atom-ui',
  plugins: [
    sass({
      includePaths: ['src/styles'],
    }),
  ],
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    vueOutputTarget({
      componentCorePackage: '@alisondelvechio/atom-ui',
      proxiesFile: '../vue/generated/index.ts',
      // One file per component, each importing its own custom element, so apps
      // only bundle what they use.
      includeImportCustomElements: true,
      includeDefineCustomElements: false,
      includePolyfills: false,
      esModules: true,
    }),
    angularOutputTarget({
      componentCorePackage: '@alisondelvechio/atom-ui',
      directivesProxyFile: '../angular/generated/index.ts',
      outputType: 'standalone',
      // Both are needed for templates to have their bindings checked and to
      // accept the bare attribute form, as in <menu-accordion expanded>.
      inlineProperties: true,
      booleanAttributes: true,
    }),
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers
    },
  ],
};
