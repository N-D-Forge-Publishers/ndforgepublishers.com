import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Used only at build time to prerender each route to static HTML (see angular.json "prerender").
const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;
