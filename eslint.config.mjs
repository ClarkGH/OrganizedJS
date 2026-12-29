import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';

export default [
    // TS files are checked by `pnpm typecheck`; the default parser can't read them.
    { ignores: ['TS/**', 'Reading Materials/**'] },
    js.configs.recommended,
    stylistic.configs.customize({
        indent: 4,
        quotes: 'single',
        semi: true,
        braceStyle: '1tbs',
        arrowParens: true,
    }),
    {
        files: ['**/*.js'],
        languageOptions: { sourceType: 'commonjs', globals: globals.node },
    },
    {
        files: ['**/*.mjs'],
        languageOptions: { sourceType: 'module', globals: globals.node },
    },
    {
        // Drill placeholders are empty functions, so their parameters are unused by design.
        rules: { 'no-unused-vars': ['error', { args: 'none' }] },
    },
];
