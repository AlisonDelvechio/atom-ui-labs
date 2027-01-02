import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { defineCustomElements } from '@alisondelvechio/atom-ui/loader';

void defineCustomElements();

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
