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
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers
    },
  ],
};
