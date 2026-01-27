import React from 'react';
import '@testing-library/jest-dom';
import { describe, test, beforeEach,expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, useTheme } from './ThemeContext.jsx';

// Small consumer component to inspect context values
const Consumer = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme}>toggle</button>
    </div>
  );
};

describe('ThemeContext', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark');
  });

  test('provides default theme and toggles theme and document class', () => {
    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>
    );

    const themeSpan = screen.getByTestId('theme');
    const button = screen.getByRole('button', { name: /toggle/i });

    // default
    expect(themeSpan).toHaveTextContent('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // toggle -> dark
    fireEvent.click(button);
    expect(themeSpan).toHaveTextContent('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // toggle -> light
    fireEvent.click(button);
    expect(themeSpan).toHaveTextContent('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
