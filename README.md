# Angular Todo App

A modern, fully-functional todo application built with Angular, TypeScript, NgModules, and RxJS.

## Features

- ✅ Add new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Filter todos (All, Active, Completed)
- ✅ Persistent storage using LocalStorage
- ✅ Clean, responsive UI
- ✅ Real-time updates with RxJS

## Tech Stack

- **Angular 17** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **NgModules** - Modular architecture
- **RxJS** - Reactive programming
- **LocalStorage** - Data persistence

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/` to view the app.

### Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── todo-list/         # Main todo list component
│   ├── models/
│   │   └── todo.model.ts      # Todo interface
│   ├── services/
│   │   └── todo.service.ts    # Todo state management
│   ├── app.component.*        # Root component
│   └── app.module.ts          # Root module
├── styles.css                 # Global styles
└── index.html                 # Entry HTML
```

## Architecture

The application follows Angular best practices:

- **Component-based architecture** - Reusable UI components
- **Service layer** - Business logic and state management
- **RxJS Observables** - Reactive data flow
- **TypeScript interfaces** - Type safety
- **NgModules** - Clear module boundaries

## Future Enhancements

- Edit existing todos
- Due dates and priorities
- Categories/tags
- Search functionality
- Drag-and-drop reordering
- Dark mode toggle
- Backend API integration

---

Built with ❤️ using Angular
