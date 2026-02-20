/**
 * Prettier Configuration
 * @see https://prettier.io/docs/en/configuration
 */
export default {
  // Line width before wrapping
  printWidth: 100,

  // Use 2 spaces for indentation
  tabWidth: 2,
  useTabs: false,

  // Always use single quotes
  singleQuote: true,

  // No trailing commas (cleaner git diffs)
  trailingComma: 'es5',

  // Add semicolons at the end of statements
  semi: true,

  // Use consistent bracket spacing
  bracketSpacing: true,

  // Put > of multi-line JSX on new line
  bracketSameLine: false,

  // Always use parentheses around arrow function parameters
  arrowParens: 'always',

  // Preserve existing prose wrapping in markdown
  proseWrap: 'preserve',

  // HTML/Astro whitespace sensitivity
  htmlWhitespaceSensitivity: 'css',

  // End files with a newline
  endOfLine: 'lf',

  // Plugins
  plugins: ['prettier-plugin-astro'],

  // Override settings for specific file types
  overrides: [
    {
      files: '*.astro',
      options: {
        parser: 'astro',
      },
    },
  ],
};
