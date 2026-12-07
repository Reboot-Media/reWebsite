export default [
  {
    files: [
      'src/roofers/intakeRouter.js',
      'functions/_shared/jevClient.js',
      'functions/api/lead.js',
    ],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
    },
    rules: {
      complexity: ['error', 10],
    },
  },
]
