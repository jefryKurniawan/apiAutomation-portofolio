const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",
  preset: 'ts-jest',
  testMatch: ['**/tests/**/*.test.ts'],
  verbose: true,
  maxWorkers: 1,
  testTimeout: 10000, 
  transform: {
    ...tsJestTransformCfg,
  },
  reporters: [
    'default',      
    [
      'jest-html-reporters',
      {
        publicPath: './report',
        filename: 'api-test-report.html',
        pageTitle: 'API Automation Portfolio Report',
        expand: false, 
        addScreenshot: false
      }
    ]
  ]
};