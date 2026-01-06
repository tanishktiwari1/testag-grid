import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';

import {
  ColDef,
  ICellRendererParams,
  ModuleRegistry,
  themeQuartz
} from 'ag-grid-community';

import {
  AllEnterpriseModule,
  LicenseManager
} from 'ag-grid-enterprise';

/* -----------------------------------------------------
   1️⃣ REGISTER ENTERPRISE MODULES
----------------------------------------------------- */
ModuleRegistry.registerModules([AllEnterpriseModule]);

/* -----------------------------------------------------
   2️⃣ SET ENTERPRISE LICENSE KEY (TOP LEVEL)
----------------------------------------------------- */
LicenseManager.setLicenseKey(
  "[TRIAL]_this_{AG_Charts_and_AG_Grid}_Enterprise_key_{AG-117218}_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_legal@ag-grid.com___For_help_with_purchasing_a_production_key_please_contact_info@ag-grid.com___You_are_granted_a_{Single_Application}_Developer_License_for_one_application_only___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_{5 February 2026}____[v3]_[0102]_MTc3MDI0OTYwMDAwMA==9d3efdd51844a5a7d4f5ab5808f942f1"
);

/* -----------------------------------------------------
   3️⃣ ROW DATA INTERFACE
----------------------------------------------------- */
interface IRow {
  make: string;
  model: string;
  price: number;
  electric: boolean;
  year: number;
  rating: number;
}

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [AgGridAngular],
  template: `
    <div class="p-6 min-h-screen bg-gray-100">
      <h1 class="text-2xl font-bold mb-4 text-center">
        AG Grid Enterprise – Pivot & Charts (Angular)
      </h1>

      <div class="w-full h-[600px] bg-white shadow-lg rounded-lg">
        <ag-grid-angular
          class="ag-theme-quartz w-full h-full"
          [rowData]="rowData"
          [columnDefs]="colDefs"
          [defaultColDef]="defaultColDef"
          [theme]="myTheme"
          [pivotMode]="true"
          [enableCharts]="true"
          [enableRangeSelection]="true"
          [animateRows]="true"
          [sideBar]="sideBar"
          [pagination]="true"
          [paginationPageSize]="8">
        </ag-grid-angular>
      </div>
    </div>
  `
})

export class AppComponent {

  /* -----------------------------------------------------
     4️⃣ QUARTZ THEME (SAME AS YOUR VERSION)
  ----------------------------------------------------- */
  public myTheme = themeQuartz.withParams({
    browserColorScheme: 'inherit',
    fontFamily: { googleFont: 'Roboto' },
    fontSize: 12,
    headerBackgroundColor: '#6F9DC0',
    headerFontSize: 14,
    oddRowBackgroundColor: '#CFB2B2'
  });

  /* -----------------------------------------------------
     5️⃣ SIDEBAR (REQUIRED FOR PIVOT UI)
  ----------------------------------------------------- */
  sideBar = {
    toolPanels: ['columns', 'filters'],
    defaultToolPanel: 'columns'
  };

  /* -----------------------------------------------------
     6️⃣ ROW DATA
  ----------------------------------------------------- */
  rowData: IRow[] = [
    { make: 'Tesla', model: 'Model Y', price: 64950, electric: true, year: 2023, rating: 4.8 },
    { make: 'Ford', model: 'F-Series', price: 33850, electric: false, year: 2022, rating: 4.5 },
    { make: 'Toyota', model: 'Corolla', price: 29600, electric: false, year: 2023, rating: 4.3 },
    { make: 'BMW', model: 'i4', price: 51900, electric: true, year: 2023, rating: 4.7 },
    { make: 'Audi', model: 'Q4 e-tron', price: 43900, electric: true, year: 2023, rating: 4.6 }
  ];

  /* -----------------------------------------------------
     7️⃣ COLUMN DEFINITIONS (PIVOT + CHART ENABLED)
  ----------------------------------------------------- */
  colDefs: ColDef<IRow>[] = [
    {
      field: 'make',
      headerName: 'Manufacturer',
      enableRowGroup: true,
      rowGroup: true
    },
    {
      field: 'year',
      enablePivot: true,
      pivot: true
    },
    {
      field: 'price',
      headerName: 'Price ($)',
      enableValue: true,
      aggFunc: 'sum',
      valueFormatter: p => p.value?.toLocaleString('en-US')
    },
    {
      field: 'rating',
      enableValue: true,
      aggFunc: 'avg',
      cellRenderer: (p: ICellRendererParams) =>
        `⭐ ${Number(p.value).toFixed(1)}`
    },
    {
      field: 'electric',
      enableRowGroup: true
    }
  ];

  /* -----------------------------------------------------
     8️⃣ DEFAULT COLUMN SETTINGS
  ----------------------------------------------------- */
  defaultColDef: ColDef = {
    flex: 1,
    sortable: true,
    filter: true,
    resizable: true,
    minWidth: 120
  };
}
