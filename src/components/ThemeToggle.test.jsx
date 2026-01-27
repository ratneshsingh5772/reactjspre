import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, beforeEach, expect } from 'vitest';
import ThemeToggle from './ThemeToggle';
import { ThemeProvider } from './ContextApi/ThemeContext.jsx';

describe('ThemeToggle', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark');
  });

  test('shows current theme and toggles on click', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const button = screen.getByRole('button');

    // initial state: light theme -> button shows 'Dark Mode' prompt
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Dark Mode');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // click -> dark mode enabled
    fireEvent.click(button);
    expect(button).toHaveTextContent('Light Mode');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // click again -> back to light
    fireEvent.click(button);
    expect(button).toHaveTextContent('Dark Mode');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
