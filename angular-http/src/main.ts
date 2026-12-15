import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((errore: unknown) => {
  console.error('Errore durante l’avvio dell’applicazione:', errore);
});
