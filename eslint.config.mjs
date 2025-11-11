import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  // Configuração base para JS e TS
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],

    languageOptions: {
      globals: globals.node,
    },

    plugins: {
      prettier: prettierPlugin,
    },

    extends: [
      js.configs.recommended, // regras recomendadas do ESLint
      prettierConfig, // desativa regras que conflitam com o Prettier
      ...tseslint.configs.recommended, // ativa suporte ao TypeScript
    ],

    rules: {
      'prettier/prettier': 'error', // << agora o Prettier RECLAMA
    },
  },
]);
