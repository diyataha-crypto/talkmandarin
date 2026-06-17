import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // Context/provider modules intentionally colocate their hook and
    // constants with the provider component - Fast Refresh may reload
    // these on edit, which is an acceptable tradeoff for this app.
    files: ['src/state/**/*.tsx', 'src/stubs/**/*.tsx', 'src/i18n/**/*.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
])
