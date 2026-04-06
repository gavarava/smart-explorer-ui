# Angular 21 Project Blueprint — Full Version (Zoneless, Material, Signals, Best Practices)

This document defines a complete, production‑grade Angular 21 project architecture.  
It includes configuration files, components, services, routing, layout, state management, styling, and coding standards.  
Use this as a **full project starter prompt** for generating a new Angular application.

---

# 🚀 Tech Stack

| Technology | Version |
|-----------|---------|
| Angular | 21.0.0 |
| Angular Material | 21.0.0 |
| Angular CDK | 21.0.0 |
| TypeScript | 5.9.x |
| RxJS | 7.8.0 |
| Node.js | ^20.19.0 \|\| ^22.12.0 \|\| ^24.0.0 |
| Zone.js | Not included (Zoneless architecture) |
| SCSS | Styling |

---

# 📦 package.json

```json
{
  "name": "smart-explorer-ui",
  "version": "1.0.0",
  "description": "An Angular 21 application with modern best practices",
  "private": true,
  "scripts": {
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  },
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
    "tslib": "^2.6.2"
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
  },
  "engines": {
    "node": "^20.19.0 || ^22.12.0 || ^24.0.0"
  }
}
