import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { provideEchartsCore } from 'ngx-echarts';
import { LicenseManager } from 'ag-grid-enterprise';
import e from 'express';

LicenseManager.setLicenseKey(
  ""
);
bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers,
    provideHttpClient(),
    provideEchartsCore({
      echarts: () => import('echarts')
    })
  ]
}).catch((err) => console.error(err));
