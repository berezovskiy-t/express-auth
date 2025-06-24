module.exports = {
  'src/**/*.{ts,tsx}': [
    'npm run lint',
    'npm run format',
    () => 'npm run type-check'
  ],
};
