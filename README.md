# Practice React - Todo Application

A modern, fully-featured Todo application built with React 19, Vite, and Tailwind CSS v4. This project demonstrates React fundamentals including Context API, hooks, local storage persistence, and component-based architecture.

## Features

- ✅ **Add Todos** - Create new tasks with a clean, intuitive interface
- ✏️ **Edit Todos** - Update existing tasks inline
- ✅ **Toggle Completion** - Mark tasks as complete/incomplete
- 🗑️ **Delete Todos** - Remove tasks you no longer need
- 💾 **Persistent Storage** - Todos are saved to localStorage and persist across sessions
- 🎨 **Modern UI** - Styled with Tailwind CSS v4 with a clean, dark theme
- ⚡ **Fast Development** - Powered by Vite with Hot Module Replacement (HMR)

## Tech Stack

- **React 19.2.0** - Latest React with modern features
- **Vite 7.2.4** - Next-generation frontend tooling
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **Context API** - State management for todos
- **LocalStorage** - Client-side data persistence

## Project Structure

```
Practice_react/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── TodoForm.jsx    # Form to add new todos
│   │   └── TodoItem.jsx    # Individual todo item component
│   ├── context/         # React Context
│   │   └── TodoContext.js  # Todo context provider and custom hook
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   ├── index.css        # Global styles with Tailwind imports
│   └── App.css          # Component-specific styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── eslint.config.js     # ESLint configuration
└── README.md            # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TodoReactWeb
```

2. Install dependencies:
```bash
npm install
```

### Available Scripts

- **Development Server**
  ```bash
  npm run dev
  ```
  Starts the development server at `http://localhost:5173` with hot module replacement.

- **Build for Production**
  ```bash
  npm run build
  ```
  Creates an optimized production build in the `dist` folder.

- **Preview Production Build**
  ```bash
  npm run preview
  ```
  Locally preview the production build.

- **Lint Code**
  ```bash
  npm run lint
  ```
  Run ESLint to check code quality and adherence to coding standards.

## Usage

1. **Adding a Todo**: Enter your task in the input field and click the add button
2. **Editing a Todo**: Click the edit button on any todo, modify the text, and save
3. **Completing a Todo**: Click the checkbox to toggle completion status
4. **Deleting a Todo**: Click the delete button to remove a todo

All changes are automatically saved to your browser's localStorage.

## Key Concepts Demonstrated

- **React Hooks**: `useState`, `useEffect`, custom hooks
- **Context API**: Global state management without prop drilling
- **Component Composition**: Reusable and modular components
- **Side Effects**: LocalStorage integration with useEffect
- **Controlled Components**: Form handling with React state
- **Array Methods**: Functional array operations (map, filter)
- **Modern JavaScript**: ES6+ syntax, destructuring, spread operators

## Development

This project uses:
- **ESLint** for code linting with React-specific rules
- **Vite** for blazing-fast development and optimized builds
- **Tailwind CSS v4** with Vite plugin for styling

## Browser Support

Modern browsers with ES6+ support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a practice project for learning React and modern web development.

## Acknowledgments

Built with [Vite](https://vite.dev/) and [React](https://react.dev/)
