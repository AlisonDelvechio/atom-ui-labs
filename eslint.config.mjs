import js from '@eslint/js';
import stencil from '@stencil/eslint-plugin';
import prettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores([
    '**/dist/',
    '**/loader/',
    '**/www/',
    '**/.stencil/',
    '**/.angular/',
    '**/coverage/',
    '**/playwright-report/',
    '**/test-results/',
    'packages/core/src/components.d.ts',
    'packages/vue/generated/',
    'packages/angular/generated/',
  ]),
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
  js.configs.recommended,
  {
    files: ['**/*.{ts,mts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['packages/core/**/*.{ts,mts,tsx}'],
    languageOptions: {
      parserOptions: { project: './packages/core/tsconfig.check.json' },
    },
  },
  {
    files: ['packages/vue/**/*.ts'],
    languageOptions: {
      parserOptions: { project: './packages/vue/tsconfig.json' },
    },
  },
  {
    files: ['packages/angular/**/*.ts'],
    languageOptions: {
      parserOptions: { project: './packages/angular/tsconfig.test.json' },
    },
  },
  {
    files: ['packages/tokens/**/*.ts'],
    languageOptions: {
      parserOptions: { project: './packages/tokens/tsconfig.json' },
    },
  },
  {
    files: ['apps/demo-angular/**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: './apps/demo-angular/tsconfig.app.json',
      },
    },
  },
  {
    // typescript-eslint cannot resolve the type of Stencil's JSX elements and
    // reports every one of them as unsafe. tsc still checks them.
    files: ['packages/core/**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
    },
  },
  {
    // The rules are listed here because the plugin's own flat configs load
    // eslint-plugin-react, which does not support ESLint 10.
    files: ['packages/core/src/components/**/*.tsx'],
    ignores: ['**/*.spec.tsx'],
    plugins: { stencil },
    rules: {
      'stencil/async-methods': 'error',
      'stencil/ban-default-true': 'error',
      'stencil/ban-exported-const-enums': 'error',
      'stencil/ban-side-effects': 'error',
      'stencil/decorators-context': 'error',
      'stencil/decorators-style': [
        'error',
        {
          prop: 'inline',
          state: 'inline',
          element: 'inline',
          event: 'inline',
          method: 'multiline',
          watch: 'multiline',
          listen: 'multiline',
        },
      ],
      'stencil/element-type': 'error',
      'stencil/enforce-slot-jsdoc': 'error',
      'stencil/methods-must-be-public': 'error',
      'stencil/no-unused-watch': 'error',
      'stencil/own-methods-must-be-private': 'error',
      'stencil/own-props-must-be-private': 'error',
      'stencil/prefer-vdom-listener': 'error',
      'stencil/props-must-be-public': 'error',
      'stencil/render-returns-host': 'error',
      'stencil/required-jsdoc': 'error',
      'stencil/required-prefix': ['error', ['atom-']],
      'stencil/reserved-member-names': 'error',
      'stencil/single-export': 'error',
      'stencil/strict-mutable': 'error',
    },
  },
  // Last, so it turns off every rule that would conflict with Prettier.
  prettier,
);
