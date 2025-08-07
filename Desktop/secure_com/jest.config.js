module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/test/**/*.spec.ts'],
  transform: {
    '^.+\\.tsx?: [
      'ts-jest',
      {
  tsconfig: 'tsconfig.json',
      },
    ],
  },
};
