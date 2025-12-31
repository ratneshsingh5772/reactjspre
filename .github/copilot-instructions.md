# AI Coding Guidelines for React + Vite + Tailwind Project

## Project Overview
This is a modern single-page React application built with Vite, React 19, and Tailwind CSS 4. The app focuses on performance and developer experience with a minimal configuration.

## Architecture
- **Entry Point**: [src/main.jsx](src/main.jsx) renders the root `<App />` component wrapped in `BrowserRouter` and `StrictMode`.
- **Routing**: `react-router-dom` v7 handles client-side routing in [src/App.jsx](src/App.jsx).
- **Styling**: Tailwind CSS 4 is used for styling, configured via `@import "tailwindcss";` in [src/index.css](src/index.css).
- **Components**: Functional components with hooks. Located in `src/components/` organized by domain (e.g., `header/`, `pages/`, `program/`).

## Tech Stack & Versions
- **Runtime**: React 19.2, React DOM 19.2
- **Build Tool**: Vite 7.2
- **Styling**: Tailwind CSS 4.1 (using `@import "tailwindcss";` syntax)
- **Routing**: React Router DOM 7.11
- **Linting**: ESLint 9

## Development Workflow
- **Start Dev Server**: `npm run dev` (Vite HMR enabled)
- **Build Production**: `npm run build` (outputs to `dist/`)
- **Lint Code**: `npm run lint`
- **Preview Build**: `npm run preview`

## Code Conventions
- **File Extensions**: Use `.jsx` for React components.
- **Component Naming**: PascalCase (e.g., `Header.jsx`, `Todo.jsx`).
- **Imports**: Use relative imports for components (e.g., `import Header from "./components/header/Header"`).
- **Styling**: Use Tailwind utility classes directly in JSX `className`. Support dark mode using `dark:` prefix.
- **State Management**: Use React Hooks (`useState`, `useEffect`) for local state.

## Key Files
- [vite.config.js](vite.config.js): Vite configuration with React plugin.
- [src/main.jsx](src/main.jsx): App bootstrap with Router provider.
- [src/App.jsx](src/App.jsx): Main layout and Route definitions.
- [src/index.css](src/index.css): Global styles and Tailwind import.
- [src/components/header/Header.jsx](src/components/header/Header.jsx): Example of navigation component.

## Specific Patterns
- **Tailwind 4**: Do not use `@tailwind base` directives. Use `@import "tailwindcss";`.
- **Routing**: Define routes using `<Routes>` and `<Route>` components in `App.jsx`.
- **Forms**: Controlled components pattern (see [src/components/program/Todo.jsx](src/components/program/Todo.jsx)).
