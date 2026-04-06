import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// Angular Concept: Bootstrap the root component with application configuration
bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err)
);

