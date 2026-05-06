/** @type {import('jest').Config} */
export default {
  testEnvironment: 'node',
  preset: null,
  transform: {},
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  setupFilesAfterEnv: ['<rootDir>/tests/test-setup.js'],
  reporters: [
    'default',
    ['json', {
      outputFile: './test-results.json',
    }],
  ],
};