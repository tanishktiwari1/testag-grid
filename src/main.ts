import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

/* -----------------------------------------------------
   AG GRID ENTERPRISE LICENSE (MUST BE HERE)
----------------------------------------------------- */
import { LicenseManager } from 'ag-grid-enterprise';

LicenseManager.setLicenseKey(
  ""
);

/* -----------------------------------------------------
   BOOTSTRAP ANGULAR APP
----------------------------------------------------- */
bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers,
    provideHttpClient()
  ]
}).catch((err) => console.error(err));
