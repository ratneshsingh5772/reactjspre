import { expect as vitestExpect } from 'vitest';

// Make Vitest's `expect` available for jest-dom which expects a global `expect`.
// Use a dynamic import so the assignment runs before jest-dom is evaluated.
globalThis.expect = vitestExpect;

await import('@testing-library/jest-dom');
