module.exports = [
  { ignores: ['coverage/**', 'node_modules/**'] },
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { require: 'readonly', module: 'writable', console: 'readonly' }
    },
    rules: { 'no-unused-vars': 'error', 'no-undef': 'error', eqeqeq: 'error' }
  }
];