# Smart Explorer UI

A modern Angular 21 application with Zoneless Change Detection demonstrating best practices and architectural patterns.

## Overview

This project is a comprehensive Angular starter template showcasing modern development practices, clean architecture, and professional development standards. It serves as a reference for building scalable Angular applications with zoneless change detection for optimal performance.

## Features

- **Standalone Components**: Modular, self-contained components without NgModule
- **Zoneless Change Detection**: Improved performance without Zone.js overhead
- **Signals**: Modern reactive state management with Angular Signals
- **Type Safety**: Strict TypeScript configuration for better code quality
- **SCSS Styling**: Advanced styling with variables, theming, and CSS custom properties
- **Angular Material**: Professional UI components
- **RxJS**: Reactive programming with observables
- **Lazy Loading**: Route-based code splitting for optimal bundle size

## Tech Stack

- **Angular**: 21.0.0
- **TypeScript**: 5.7.2
- **RxJS**: 7.8.0
- **Angular Material**: 21.0.0
- **Angular CDK**: 21.0.0
- **SCSS**: For advanced styling

## Project Structure

```
src/
├── app/
│   ├── app.config.ts              # Application configuration
│   ├── app.routes.ts              # Routing setup
│   ├── app.component.*            # Root component
│   ├── components/                # Feature components
│   │   └── home/                  # Home feature component
│   ├── directives/                # Custom directives
│   ├── pipes/                     # Custom pipes
│   ├── services/                  # Business logic & API services
│   ├── model/                     # Data models & interfaces
│   ├── utils/                     # Utility functions
│   └── styles/                    # Global SCSS styles
├── main.ts                        # Application bootstrap
├── index.html                     # HTML template
└── styles.scss                    # Global styles
```

## Quick Start

### Prerequisites
- Node.js (Latest LTS)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change source files.

### Build for Production

```bash
npm run build
```

Artifacts will be stored in the `dist/` directory.

### Run Tests

```bash
npm test
```

## Development Guidelines

### Components
- Use standalone components with OnPush change detection
- Keep components focused on a single responsibility
- Use directives for DOM manipulation
- Prefer presentational (dumb) components for reusability

### Services
- Implement with `providedIn: 'root'` for singleton pattern
- Use async/await for HTTP calls
- Implement proper error handling
- Focus on domain logic and API communication

### State Management
- Use Angular Signals for reactive state
- Leverage computed values for derived state
- Implement immutable state updates

### Styling
- Use SCSS variables from `src/app/styles/variables.scss`
- Apply CSS custom properties via `src/app/styles/theme.scss`
- Follow BEM naming convention for CSS classes
- Maintain responsive design with media queries

## File Organization

```
components/
  └── my-feature/
      ├── my-feature.component.ts
      ├── my-feature.component.html
      └── my-feature.component.scss

services/
  ├── api.service.ts
  ├── state.service.ts
  └── data/
      └── data.json

model/
  ├── entity.ts
  └── context.ts

directives/
  ├── custom.directive.ts
  └── custom.directive.spec.ts

pipes/
  ├── custom.pipe.ts
  └── custom.pipe.spec.ts
```

## Key Features Implementation

### 1. Standalone Components
Components are self-contained with their own dependencies:

```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './example.component.html',
  styleUrl: './example.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExampleComponent {}
```

### 2. Signal-based State Management
Reactive state management using Angular Signals:

```typescript
counter = signal(0);
doubledCounter = computed(() => this.counter() * 2);

incrementCount() {
  this.counter.update(value => value + 1);
}
```

### 3. Zoneless Change Detection
Enabled by default for improved performance:

```typescript
provideExperimentalZonelessChangeDetection()
```

### 4. Type-Safe Models
TypeScript interfaces for all data:

```typescript
export interface Entity {
  id: string;
  name: string;
  createdAt: Date;
}
```

### 5. SCSS Organization
Centralized styling with variables and theming:

```scss
// Using predefined variables
.button {
  background-color: var(--primary-color);
  padding: var(--spacing-unit);
  border-radius: var(--border-radius-md);
}
```

## Best Practices Applied

1. ✅ **TypeScript Strict Mode**: Enforces type safety
2. ✅ **OnPush Change Detection**: Optimizes performance
3. ✅ **Zoneless Change Detection**: Reduces overhead
4. ✅ **Lazy Loading Routes**: Improves initial load time
5. ✅ **Services with DI**: Promotes testability
6. ✅ **CSS Custom Properties**: Enables runtime theming
7. ✅ **SCSS Organization**: Maintains consistency
8. ✅ **Unit Tests**: Includes test examples for all artifact types

## Testing

The project includes examples for testing:
- Components with fixtures
- Services with mocking
- Directives with event simulation
- Pipes with transformation tests

Run tests with:
```bash
npm test
```

## Documentation
## 🔍 Document Quick Lookup

### By Topic

#### **Components**
- QUICK_REFERENCE.md → Component Template
- SETUP_GUIDE.md → Component Structure
- README.md → Project Structure

#### **Services**
- QUICK_REFERENCE.md → Service Template
- SETUP_GUIDE.md → Services & Data Flow
- QUICK_REFERENCE.md → Dependency Injection

#### **Styling**
- SETUP_GUIDE.md → Styling section
- QUICK_REFERENCE.md → Style Variables
- README.md → Styling guidelines

#### **Testing**
- SETUP_GUIDE.md → Testing section
- QUICK_REFERENCE.md → Testing Examples
- README.md → Testing guidelines

#### **Forms**
- QUICK_REFERENCE.md → Form Examples
- SETUP_GUIDE.md → Forms section
- QUICK_REFERENCE.md → Reactive Forms

#### **Routing**
- QUICK_REFERENCE.md → Route Configuration
- SETUP_GUIDE.md → Routing section
- README.md → Lazy Loading

#### **State Management**
- QUICK_REFERENCE.md → Signal Usage
- SETUP_GUIDE.md → State Management
- README.md → Signals for State

#### **Performance**
- SETUP_GUIDE.md → Performance Tips
- README.md → Best Practices
- QUICK_REFERENCE.md → OnPush Strategy

---

For detailed setup instructions and development guidelines, see [SETUP_GUIDE.md](docs/SETUP_GUIDE.md)

For Angular starter prompt and requirements, see [ANGULAR_PROJECT_STARTER_PROMPT.md](docs/ANGULAR_PROJECT_STARTER_PROMPT.md)

## Useful Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Watch and rebuild on changes
npm run watch

# Run unit tests
npm test

# Generate a new component
ng generate component components/my-component

# Generate a new service
ng generate service services/my-service
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular Material Components](https://material.angular.io)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Contributing

This is a template project. Feel free to use it as a reference for your own Angular applications.

## License

MIT License - See LICENSE file for details

---

Built with ❤️ following Angular best practices and modern development standards

