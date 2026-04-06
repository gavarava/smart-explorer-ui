# Optional Dependencies Guide

This document outlines optional dependencies you may want to add to your Angular project based on your specific needs.

## HTTP & API Management

### HttpClient Interceptors
Already included in core dependencies.

### Axios Alternative
If you prefer axios instead of HttpClient:
```bash
npm install axios
```

## State Management

### NgRx (Advanced State Management)
For large-scale applications requiring Redux-like state management:
```bash
npm install @ngrx/store @ngrx/effects @ngrx/entity @ngrx/store-devtools
```

### Akita (Alternative State Management)
Simpler alternative to NgRx:
```bash
npm install @datorama/akita
```

## Forms & Validation

### ng-zorro (Chinese UI Library)
```bash
npm install ng-zorro-antd
```

### PrimeNG (Alternative UI Library)
```bash
npm install primeng primeicons
```

### FormKit (Advanced Form Management)
```bash
npm install @formkit/core @formkit/frameworks @formkit/vue
```

## Data Table & Grid

### AG Grid
Professional data grid:
```bash
npm install ag-grid-angular ag-grid-community
```

### ngx-datatable
Lightweight data table:
```bash
npm install @swimlane/ngx-datatable
```

## Charts & Visualizations

### Chart.js Integration
```bash
npm install chart.js ng2-charts
```

### D3.js Integration
```bash
npm install d3 d3-ng
```

### Plotly
```bash
npm install plotly.js-dist-min plotly-angular
```

## Code Quality & Linting

### ESLint (Code Linting)
```bash
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin @angular-eslint/eslint-plugin
```

### Prettier (Code Formatting)
```bash
npm install --save-dev prettier eslint-config-prettier eslint-plugin-prettier
```

### Husky (Git Hooks)
```bash
npm install --save-dev husky lint-staged
npx husky install
```

## Testing Enhancements

### Jest Integration
As alternative to Karma:
```bash
npm install --save-dev jest @angular/core/testing jest-preset-angular
```

### Cypress (E2E Testing)
```bash
npm install --save-dev cypress
```

### Spectator (Test Helper)
Simplifies component testing:
```bash
npm install --save-dev @ngneat/spectator
```

## Development Tools

### ng-devui (DevUI Component Library)
```bash
npm install ng-devui
```

### NxWorkspace (Monorepo Support)
For large projects with multiple libraries:
```bash
npm install nx @nx/angular
```

## Performance & Bundling

### NGCC (Angular Compatibility Compiler)
Usually automatic, but can be forced:
```bash
npx ngcc
```

### Webpack Bundle Analyzer
```bash
npm install --save-dev webpack-bundle-analyzer
```

## i18n (Internationalization)

### ngx-translate
For multi-language support:
```bash
npm install @ngx-translate/core @ngx-translate/http-loader
```

### Angular i18n
Built-in Angular solution (no npm install needed).

## Authentication

### Auth0
```bash
npm install @auth0/auth0-angular
```

### Okta
```bash
npm install @okta/okta-angular
```

### Firebase Auth
```bash
npm install firebase @angular/fire
```

## Real-time Communication

### Socket.io
```bash
npm install socket.io-client
```

### Firebase Realtime
```bash
npm install firebase @angular/fire
```

## PDF Generation

### pdfmake
```bash
npm install pdfmake
npm install --save-dev @types/pdfmake
```

### jsPDF
```bash
npm install jspdf
```

## Excel Export

### xlsx
```bash
npm install xlsx
```

### ExcelJS
```bash
npm install exceljs
```

## Date & Time

### ngx-daterangepicker-material
```bash
npm install ngx-daterangepicker-material moment
```

### date-fns
```bash
npm install date-fns
```

## Animation

### Framer Motion Alternative
### ng-animate (Lightweight)
```bash
npm install ng-animate
```

## Storage

### NgxWebstorage
```bash
npm install ngx-webstorage
```

### Ngrx-store-persist
```bash
npm install ngrx-store-persist
```

## Utilities

### Lodash
```bash
npm install lodash
npm install --save-dev @types/lodash
```

### RxJS Operators
Already included with rxjs@7.8.0

## Environment Configuration

### dotenv
```bash
npm install dotenv
```

### ngx-config
```bash
npm install @ngx-config/core
```

## Installation Workflow

For any of the above packages:

1. **Research the package** - Check npm, GitHub, and documentation
2. **Check compatibility** - Verify Angular 19+ support
3. **Install** - Use `npm install package-name`
4. **Add to app** - Import in components/services as needed
5. **Test** - Ensure it works with your setup

## Recommended Optional Packages

If starting a new project, consider adding:

1. **ESLint + Prettier** - Code quality
   ```bash
   npm install --save-dev eslint @typescript-eslint/eslint-plugin prettier
   ```

2. **Cypress** - E2E Testing
   ```bash
   npm install --save-dev cypress
   ```

3. **ngx-translate** - Multi-language support
   ```bash
   npm install @ngx-translate/core @ngx-translate/http-loader
   ```

4. **Lodash** - Utility functions
   ```bash
   npm install lodash
   npm install --save-dev @types/lodash
   ```

5. **Firebase** - Backend services
   ```bash
   npm install firebase @angular/fire
   ```

## Checking for Updates

Keep dependencies up to date:

```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm update package-name@latest

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

## Peer Dependency Issues

If you encounter peer dependency warnings:

Option 1: Force installation (not recommended)
```bash
npm install --legacy-peer-deps
```

Option 2: Use compatible versions (recommended)
```bash
npm install package-name@compatible-version
```

---

For more information on specific packages, visit [npm.js](https://www.npmjs.com/) or the package's documentation.

