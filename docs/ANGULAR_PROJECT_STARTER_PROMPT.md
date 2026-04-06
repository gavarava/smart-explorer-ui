# Angular Project Starter Prompt

You are an expert Angular developer tasked with creating a new Angular project following modern best practices and the structure defined below.

## Project Overview
Create a well-structured Angular 21 application with a clear separation of concerns, using modern Angular patterns including:
- Standalone components (Angular 21)
- Signals for state management
- **Zoneless change detection** (stable API in Angular 21)
- Reactive programming with RxJS
- Template-based Angular Forms for simple forms
- Reactive Forms for complex forms
- Angular Routing with lazy loading
- Material Design components

## Tech Stack
- **Angular**: 21.0.0 (Zoneless Change Detection enabled)
- **TypeScript**: 5.9.0 (Angular 21 requires TypeScript >=5.9.0)
- **RxJS**: 7.8.0
- **Angular Material**: 21.0.0
- **Angular CDK**: 21.0.0
- **SCSS**: For styling
- **Node.js**: Latest LTS
- **Note**: Zone.js is NOT included (zoneless architecture)

## TypeScript Configuration

For Angular 21 with Zoneless Change Detection:
```json
{
  "compilerOptions": {
    "target": "es2023",
    "module": "es2022",
    "lib": ["ES2023", "dom"],
    "strict": true,
    "moduleResolution": "node"
  }
}
```

**Important Notes:**
- `target` can be ES2023 (the TypeScript compilation target)
- `module` must be ES2022 (the module system output - ES2023 is not valid)
- Both work together: compile ES2023 features down to ES2022 modules

## Dependencies for Angular 21

### Required Dependencies (package.json)
```json
{
  "dependencies": {
    "@angular/animations": "^21.0.0",
    "@angular/cdk": "^21.0.0",
    "@angular/common": "^21.0.0",
    "@angular/compiler": "^21.0.0",
    "@angular/core": "^21.0.0",
    "@angular/forms": "^21.0.0",
    "@angular/material": "^21.0.0",
    "@angular/platform-browser": "^21.0.0",
    "@angular/platform-browser-dynamic": "^21.0.0",
    "@angular/router": "^21.0.0",
    "rxjs": "^7.8.0",
    "tslib": "^2.3.0"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "^21.0.0",
    "@angular/cli": "^21.0.0",
    "@angular/compiler-cli": "^21.0.0",
    "@types/jasmine": "~5.1.0",
    "jasmine-core": "~5.1.0",
    "karma": "~6.4.0",
    "karma-chrome-launcher": "~3.2.0",
    "karma-coverage": "~2.2.0",
    "karma-jasmine": "~5.1.0",
    "karma-jasmine-html-reporter": "~2.1.0",
    "typescript": "~5.9.0"
  }
}
```

### Compatibility Notes
- **Angular 21.0.0**: All core and Material packages must match
- **TypeScript 5.9.0**: Angular 21 requires TypeScript >=5.9.0
- **RxJS 7.8.0**: Compatible with Angular 21+
- **NO Zone.js**: Zoneless architecture means zone.js is NOT included
- **Material 21.0.0**: Includes all CDK components at same version

## Important: Upgrading from Angular 19 to Angular 21

If upgrading from Angular 19.x, a **clean npm install** is required:

```bash
# Delete old node_modules (important!)
rmdir /s /q node_modules
# or on Unix/Mac: rm -rf node_modules

# Delete package-lock.json
del package-lock.json
# or on Unix/Mac: rm package-lock.json

# Clear npm cache
npm cache clean --force

# Fresh install (this will install Angular 21.0.0)
npm install
```

**Why this is important:**
- Old Angular 19 packages will conflict with Angular 21 packages
- Package resolution is different between versions
- TypeScript cannot find modules with mixed versions
- Clean install ensures all dependencies are correct

## Troubleshooting: Module Not Found Errors

If you see errors like:
```
TS2307: Cannot find module '@angular/core/primitives/di'
TS2307: Cannot find module '@angular/common/http'
```

This indicates:
1. node_modules has a mix of old and new Angular versions
2. Solution: Run the clean install commands above
3. Then run: `npm run build`

Expected successful build output:
```
✔ Browser application bundle generation complete.
✔ Compilation successful.
```

## Project Structure

```
src/
├── app/
│   ├── app.config.ts                 # Application configuration
│   ├── app.routes.ts                 # Routing configuration
│   ├── app.component.ts              # Root component
│   ├── app.component.html
│   ├── app.component.scss
│   ├── components/
│   │   ├── presentational-component-1/
│   │   │   ├── presentational-component-1.component.ts
│   │   │   ├── presentational-component-1.component.html
│   │   │   └── presentational-component-1.component.scss
│   │   ├── presentational-component-2/
│   │   │   ├── presentational-component-2.component.ts
│   │   │   ├── presentational-component-2.component.html
│   │   │   └── presentational-component-2.component.scss
│   │   └── smart-component/
│   │       ├── smart-component.component.ts
│   │       ├── smart-component.component.html
│   │       └── smart-component.component.scss
│   ├── directives/
│   │   ├── custom.directive.ts
│   │   └── custom.directive.spec.ts
│   ├── pipes/
│   │   ├── custom.pipe.ts
│   │   └── custom.pipe.spec.ts
│   ├── services/
│   │   ├── api.service.ts           # API service with async/await
│   │   ├── state.service.ts         # State management
│   │   └── data/
│   │       ├── api.adapter.ts
│   │       └── category-data.json
│   ├── model/
│   │   ├── entity.ts                # TypeScript model/interface
│   │   └── context.ts               # Context/state models
│   ├── utils/
│   │   └── utility-functions.ts     # Helper functions
│   └── styles/
│       ├── variables.scss           # SCSS variables
│       └── theme.scss               # Theme configuration
├── index.html
├── main.ts
└── styles.scss
```

## Coding Standards & Best Practices

### Component Structure
1. **Use Standalone Components**
   ```typescript
   @Component({
     selector: 'app-example',
     standalone: true,
     imports: [CommonModule, FormsModule, MatButtonModule],
     templateUrl: './example.component.html',
     styleUrl: './example.component.scss',
     changeDetection: ChangeDetectionStrategy.OnPush
   })
   ```

2. **Signals for State Management**
   ```typescript
   // Use signals for reactive state
   counter = signal(0);
   doubledCounter = computed(() => this.counter() * 2);
   ```

3. **Angular Concepts Comments**
   - Add comments explaining Angular concepts when building components
   - Comment on dependency injection, lifecycle hooks, and signal patterns
   - Example: `// Angular Concept: OnInit lifecycle hook for component initialization`

### Services & Data Flow
1. **Use async/await instead of Promises**
   ```typescript
   async fetchData(): Promise<Data> {
     try {
       const response = await this.http.get<Data>(url).toPromise();
       return response;
     } catch (error) {
       // Handle error
     }
   }
   ```

2. **Services should provide domain logic and API calls**
   - Implement API adapters for external communication
   - Use `providedIn: 'root'` for singleton services
   - Keep services focused on single responsibility

### Forms
- **Default to Template-based Angular Forms**
  ```typescript
  // Template reference variable for form access
  @ViewChild('form') form!: NgForm;
  
  // Use two-way binding with ngModel
  [(ngModel)]="model.property"
  ```
- Use Angular Material form components (MatFormField, MatInput, etc.)
- Implement proper validation with error messages

### Styling
- Use **SCSS** for all component styles
- Maintain a centralized theme configuration
- Follow BEM (Block Element Modifier) naming for CSS classes
- Use SCSS variables for colors, spacing, and typography
- Example structure:
  ```scss
  // variables.scss
  $primary-color: #3f51b5;
  $spacing-unit: 1rem;
  ```

### Dependency Management
- **Dependencies should point downwards** in the architecture
- Smart components → Services → Models
- Presentational components should be reusable and not depend on services
- Use constructor injection for dependencies

### Testing
- Create `.spec.ts` files for unit tests
- Use Jasmine for testing framework
- Mock services and use test fixtures
- Test component logic, directives, and pipes

### File Naming Conventions
- Components: `component-name.component.ts`
- Services: `service-name.service.ts`
- Directives: `directive-name.directive.ts`
- Pipes: `pipe-name.pipe.ts`
- Models: `model-name.ts`
- Spec files: `*.spec.ts`

## Example: Hello World Component

### Component TypeScript (hello-world.component.ts)
```typescript
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

// Angular Concept: Standalone component with ChangeDetectionStrategy.OnPush for performance
@Component({
  selector: 'app-hello-world',
  standalone: true,
  imports: [CommonModule],
  template: `<h1>Hello World</h1>`,
  styles: [`h1 { color: var(--primary-color); }`],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HelloWorldComponent {}
```

### Using the Component in App Component
```typescript
import { Component } from '@angular/core';
import { HelloWorldComponent } from './components/hello-world/hello-world.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HelloWorldComponent],
  template: `<app-hello-world></app-hello-world>`,
})
export class AppComponent {}
```

## Zoneless Change Detection

For Angular 21, zoneless change detection is a stable API (no longer experimental):

### In app.config.ts
```typescript
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),  // Stable API (not experimental)
    provideRouter(appRoutes),
    provideAnimations(),
    provideHttpClient(),
  ]
};
```

### Key Benefits
- **No Zone.js**: Eliminates Zone.js dependency entirely
- **Smaller Bundle**: Zone.js (~60KB) not included
- **Better Performance**: Faster change detection without Zone wrapping
- **Cleaner Architecture**: No need for zone-related workarounds
- **Stable API**: Fully supported in Angular 21+

### Configuration
- Polyfills array must be empty: `"polyfills": []`
- No zone.js imports or dependencies
- TypeScript target should be ES2023 or higher

## Key Guidelines

1. **Zoneless Architecture**: Build without Zone.js for optimal performance
2. **Modularity**: Each component should have a single responsibility
3. **Reusability**: Presentational components should be dumb and reusable
4. **Performance**: Use ChangeDetectionStrategy.OnPush everywhere
5. **Type Safety**: Use TypeScript interfaces and strict mode for all data models
6. **Modern JavaScript**: Leverage ES2023 features (available with target ES2023)
7. **Error Handling**: Implement proper error handling in services and components
8. **Documentation**: Comment complex logic and Angular patterns
9. **Naming**: Use clear, descriptive names for files, classes, and variables
10. **Consistency**: Follow the established patterns and conventions

## npm Scripts
```json
{
  "start": "ng serve",
  "build": "ng build",
  "watch": "ng build --watch --configuration development",
  "test": "ng test"
}
```

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build

# Run tests
npm test
```

## Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular Material Components](https://material.angular.io)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)

---

Use this prompt as a guide when generating new Angular projects or components. Ensure consistency with these standards throughout the application.

