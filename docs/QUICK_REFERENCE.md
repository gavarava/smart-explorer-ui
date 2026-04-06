# Quick Reference Guide

## Common Commands

### Development

```bash
# Start development server
npm start

# Build for production
npm run build

# Watch and rebuild
npm run watch

# Run tests
npm test
```

### Generate New Files

```bash
# Generate component
ng generate component components/my-component
ng g c components/my-component

# Generate service
ng generate service services/my-service
ng g s services/my-service

# Generate directive
ng generate directive directives/my-directive
ng g d directives/my-directive

# Generate pipe
ng generate pipe pipes/my-pipe
ng g p pipes/my-pipe
```

## Component Template

Create a new component using this template:

```typescript
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

// Angular Concept: Standalone component with OnPush change detection
@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyComponentComponent {}
```

## Service Template

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Angular Concept: Service with providedIn 'root' for singleton
@Injectable({
  providedIn: 'root',
})
export class MyService {
  constructor(private http: HttpClient) {}

  async fetchData<T>(url: string): Promise<T> {
    try {
      const response = await this.http.get<T>(url).toPromise();
      if (!response) throw new Error('No response');
      return response;
    } catch (error) {
      console.error('Error:', error);
      throw error;
    }
  }
}
```

## Directive Template

```typescript
import { Directive, ElementRef, HostListener } from '@angular/core';

// Angular Concept: Custom directive for DOM manipulation
@Directive({
  selector: '[appMyDirective]',
  standalone: true,
})
export class MyDirective {
  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    // Handle mouse enter
  }

  @HostListener('mouseleave') onMouseLeave() {
    // Handle mouse leave
  }
}
```

## Pipe Template

```typescript
import { Pipe, PipeTransform } from '@angular/core';

// Angular Concept: Custom pipe for data transformation
@Pipe({
  name: 'myPipe',
  standalone: true,
})
export class MyPipe implements PipeTransform {
  transform(value: string): string {
    // Transform logic
    return value;
  }
}
```

## Import Paths

Use path aliases for cleaner imports:

```typescript
// Instead of:
import { MyService } from '../../../services/my-service/my-service.service';

// Use:
import { MyService } from '@services/my-service.service';
```

Available aliases:
- `@app/*` - App folder
- `@components/*` - Components folder
- `@services/*` - Services folder
- `@models/*` - Models folder
- `@directives/*` - Directives folder
- `@pipes/*` - Pipes folder
- `@utils/*` - Utilities folder
- `@styles/*` - Styles folder

## Style Variables

Use SCSS variables in your components:

```scss
@import '@styles/variables.scss';

.my-component {
  background-color: $primary-color;
  padding: $spacing-unit;
  border-radius: $border-radius-md;
  color: var(--text-color);
  box-shadow: var(--shadow-md);
}
```

## Available Variables

### Colors
- `$primary-color` - #3f51b5
- `$secondary-color` - #ff4081
- `$accent-color` - #4dd0e1
- `$success-color` - #4caf50
- `$warning-color` - #ff9800
- `$error-color` - #f44336

### Spacing
- `$spacing-xs` - 0.25rem
- `$spacing-sm` - 0.5rem
- `$spacing-md` - 1rem
- `$spacing-lg` - 1.5rem
- `$spacing-xl` - 2rem
- `$spacing-2xl` - 3rem

### Typography
- `$font-family-base` - 'Roboto', sans-serif
- `$font-weight-light` - 300
- `$font-weight-normal` - 400
- `$font-weight-medium` - 500
- `$font-weight-bold` - 700

### Border Radius
- `$border-radius-sm` - 2px
- `$border-radius-md` - 4px
- `$border-radius-lg` - 8px
- `$border-radius-full` - 9999px

## Form Examples

### Template-based Form

```typescript
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form #form="ngForm" (ngSubmit)="onSubmit()">
      <input [(ngModel)]="model.name" name="name" />
      <button type="submit">Submit</button>
    </form>
  `,
})
export class FormComponent {
  @ViewChild('form') form!: NgForm;
  model = { name: '' };

  onSubmit() {
    console.log(this.model);
  }
}
```

### Reactive Form

```typescript
@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="name" />
      <button type="submit">Submit</button>
    </form>
  `,
})
export class ReactiveFormComponent {
  form = this.fb.group({
    name: ['', Validators.required],
  });

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    console.log(this.form.value);
  }
}
```

## Signal Usage

```typescript
// Create a signal
count = signal(0);

// Create a computed signal
doubledCount = computed(() => this.count() * 2);

// Update a signal
this.count.set(5);           // Set to value
this.count.update(v => v + 1); // Update based on current value

// Read a signal
console.log(this.count());

// In template
{{ count() }}
{{ doubledCount() }}
```

## Route Configuration

Add routes in `app.routes.ts`:

```typescript
export const appRoutes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'feature',
    loadComponent: () =>
      import('./components/feature/feature.component').then(m => m.FeatureComponent),
  },
];
```

## Dependency Injection

Inject services in components:

```typescript
constructor(private myService: MyService) {}
```

Inject in services:

```typescript
constructor(private http: HttpClient) {}
```

## Testing

### Component Test

```typescript
describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### Service Test

```typescript
describe('MyService', () => {
  let service: MyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
```

## Useful Resources

- [Angular Docs](https://angular.io/docs)
- [RxJS Docs](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Material Design](https://material.io/)

## Project Documentation Files

- [README.md](../README.md) - Project overview
- [ANGULAR_PROJECT_STARTER_PROMPT_MINI.md](ANGULAR_PROJECT_STARTER_PROMPT_MINI.md) 

---

For more information, see the documentation files in the project root.

