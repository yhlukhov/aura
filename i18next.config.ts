export default {
  locales: ['en', 'ru', 'ua'],
  extract: {
    input: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}'],
    output: 'locales/{{language}}/{{namespace}}.json',
  },
}