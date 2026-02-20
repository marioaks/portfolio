/**
 * Utility Functions
 *
 * General-purpose helper functions used across the site.
 * Keep this file focused on pure, reusable utilities.
 */

/**
 * Convert a string to kebab-case for URL slugs
 *
 * @example
 * toSlug("Hello World") // "hello-world"
 * toSlug("FIT Platform") // "fit-platform"
 */
export function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Format a date for display
 *
 * @example
 * formatDate(new Date('2024-01-15')) // "January 15, 2024"
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format a date as a short string
 *
 * @example
 * formatDateShort(new Date('2024-01-15')) // "Jan 2024"
 */
export function formatDateShort(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  });
}

/**
 * Estimate reading time for content
 *
 * @param content - The text content to analyze
 * @returns Reading time in minutes
 *
 * @example
 * getReadingTime("Lorem ipsum...") // 5
 */
export function getReadingTime(content: string): number {
  const WORDS_PER_MINUTE = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / WORDS_PER_MINUTE);
}

/**
 * Count common elements between two arrays
 *
 * Useful for calculating category overlap between projects.
 *
 * @example
 * commonCategories(['a', 'b', 'c'], ['b', 'c', 'd']) // 2
 */
export function commonCategories(a: string[], b: string[]): number {
  const setB = new Set(b);
  return [...new Set(a)].filter((x) => setB.has(x)).length;
}

/**
 * Clamp a number between min and max values
 *
 * @example
 * clamp(5, 0, 10) // 5
 * clamp(-5, 0, 10) // 0
 * clamp(15, 0, 10) // 10
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Capitalize the first letter of a string
 *
 * @example
 * capitalize("hello") // "Hello"
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert kebab-case to Title Case
 *
 * @example
 * kebabToTitle("product-design") // "Product Design"
 */
export function kebabToTitle(str: string): string {
  return str
    .split('-')
    .map((word) => capitalize(word))
    .join(' ');
}
