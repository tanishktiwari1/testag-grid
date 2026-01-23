import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { NgIf } from '@angular/common';
import { ChartPopup } from './chart-popup/chart-popup';
import { AgGridAngular } from 'ag-grid-angular';
import {
  ColDef,
  GridApi,
  ICellRendererParams,
  ModuleRegistry,
  themeQuartz
} from 'ag-grid-community';

import { AllEnterpriseModule, LicenseManager } from 'ag-grid-enterprise';
import { NgxEchartsModule } from 'ngx-echarts';
import { ChartService } from './Services/chart-service';
import type { EChartsOption } from 'echarts';

// REGISTER ENTERPRISE MODULES
ModuleRegistry.registerModules([AllEnterpriseModule]);

// SET ENTERPRISE LICENSE KEY
LicenseManager.setLicenseKey(
  "[TRIAL]_this_{AG_Charts_and_AG_Grid}_Enterprise_key_{AG-117218}_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_legal@ag-grid.com___For_help_with_purchasing_a_production_key_please_contact_info@ag-grid.com___You_are_granted_a_{Single_Application}_Developer_License_for_one_application_only___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_{5 February 2026}____[v3]_[0102]_MTc3MDI0OTYwMDAwMA==9d3efdd51844a5a7d4f5ab5808f942f1"
);

// ROW DATA INTERFACE
export interface IRow {
  id: number;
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
  imports: [AgGridAngular, NgIf, NgClass, ChartPopup],
  template: `
    <div class="p-6 min-h-screen bg-gray-100">

      <h1 class="text-2xl font-bold mb-4 text-center">
        AG Grid Enterprise – Pivot & Charts (Angular)
      </h1>

              <div class="flex gap-3 mt-4">
    <button
      class="px-4 py-2 bg-blue-600 text-white rounded"
      [disabled]="!selectedRows.length"
      (click)="openChart()">
      View Chart
    </button>
  </div>

<!-- Inventory Filter Buttons -->
<div class="flex gap-3 mb-3 mt-3">

  <button
    class="w-40 h-10 rounded-md border text-sm font-medium
           flex items-center justify-center
           transition-colors duration-200"
    [ngClass]="{
      'bg-blue-600 text-white border-blue-600': electricFilter === 'ALL',
      'bg-white text-gray-800 hover:bg-gray-100': electricFilter !== 'ALL'
    }"
    (click)="applyElectricFilter('ALL')">
    All
  </button>

  <button
    class="w-40 h-10 rounded-md border text-sm font-medium
           flex items-center justify-center
           transition-colors duration-200"
    [ngClass]="{
      'bg-blue-600 text-white border-blue-600': electricFilter === 'ELECTRIC',
      'bg-white text-gray-800 hover:bg-gray-100': electricFilter !== 'ELECTRIC'
    }"
    (click)="applyElectricFilter('ELECTRIC')">
    Electric
  </button>

  <button
    class="w-40 h-10 rounded-md border text-sm font-medium
           flex items-center justify-center
           transition-colors duration-200"
    [ngClass]="{
      'bg-blue-600 text-white border-blue-600': electricFilter === 'NON_ELECTRIC',
      'bg-white text-gray-800 hover:bg-gray-100': electricFilter !== 'NON_ELECTRIC'
    }"
    (click)="applyElectricFilter('NON_ELECTRIC')">
    Non-Electric
  </button>

</div>



      <div class="w-full h-[600px] bg-white shadow-lg rounded-lg mt-3">
        <ag-grid-angular
          class="ag-theme-quartz w-full h-full"
          [rowData]="rowData"
          [columnDefs]="colDefs"
          [defaultColDef]="defaultColDef"
          [isExternalFilterPresent]="isExternalFilterPresent.bind(this)"
          [doesExternalFilterPass]="doesExternalFilterPass.bind(this)"
          rowSelection="multiple"
          [rowDragManaged]="true"
          [theme]="myTheme"
          [animateRows]="true"
          [pivotMode]="false"
          [sideBar]="sideBar"
          (gridReady)="onGridReady($event)"
          (selectionChanged)="onSelectionChanged()"
          (sortChanged)="onSortChanged()"
          (rowDragEnd)="onRowDragEnd()"
          (rowDragEnter)="onRowDragEnter()">
        </ag-grid-angular>
      </div>

    <app-chart-popup
    *ngIf="showChartPopup"
    [options]="chartOptions"
    (chartTypeChange)="onChartTypeChange($event)"
    (axisChange)="onAxisChange($event)"
    (close)="showChartPopup = false">
  </app-chart-popup>

    </div>
  `
})
export class AppComponent {

  constructor(private chartService: ChartService) { }

  chartOptions!: EChartsOption;
  // GRID
  electricFilter: 'ALL' | 'ELECTRIC' | 'NON_ELECTRIC' = 'ALL';
  totalCount = 0;
  electricCount = 0;
  nonElectricCount = 0;
  private gridApi!: GridApi;
  // currentX: keyof IRow = 'make';
  currentY: ('price' | 'rating')[] = ['price', 'rating'];

  rowData: IRow[] = [
    { id: 1, make: 'Tesla', model: 'Model Y', price: 64950, electric: true, year: 2023, rating: 4.8 },
    { id: 2, make: 'Ford', model: 'F-Series', price: 33850, electric: false, year: 2022, rating: 4.5 },
    { id: 3, make: 'Toyota', model: 'Corolla', price: 29600, electric: false, year: 2023, rating: 4.3 },
    { id: 4, make: 'BMW', model: 'i4', price: 51900, electric: true, year: 2023, rating: 4.7 },
    { id: 5, make: 'Audi', model: 'Q4 e-tron', price: 43900, electric: true, year: 2023, rating: 4.6 }
  ];

  colDefs: ColDef<IRow>[] = [
    {
      field: 'make',
      headerName: 'Manufacturer',
      checkboxSelection: true,
      headerCheckboxSelection: true,
      rowDrag: true,
      filter: 'agTextColumnFilter'
    },
    {
      field: 'model',
      filter: 'agTextColumnFilter'
    },
    { field: 'year', enablePivot: true, filter: 'agNumberColumnFilter' },
    {
      field: 'price',
      headerName: 'Price ($)',
      enableValue: true,
      aggFunc: 'sum',
      filter: 'agNumberColumnFilter',
      valueFormatter: p => p.value?.toLocaleString('en-US')
    },
    {
      field: 'rating',
      enableValue: true,
      aggFunc: 'avg',
      filter: 'agNumberColumnFilter',
      cellRenderer: (p: ICellRendererParams) =>
        `⭐ ${Number(p.value).toFixed(1)}`
    },
    { field: 'electric', filter: 'agSetColumnFilter' }
  ];

  defaultColDef: ColDef = {
    flex: 1,
    sortable: true,
    filter: true,
    resizable: true,
    floatingFilter: true,
    minWidth: 120
  };

  sideBar = {
    toolPanels: ['columns', 'filters'],
    defaultToolPanel: 'columns'
  };

  myTheme = themeQuartz.withParams({
    browserColorScheme: 'inherit',
    fontFamily: { googleFont: 'Roboto' },
    fontSize: 12,
    headerFontSize: 14,
    headerBackgroundColor: '#6F9DC0',
    oddRowBackgroundColor: '#CFB2B2'
  });

  // CHART
  chartType: 'line' | 'bar' | 'area' | 'stacked' = 'line';
  xField: 'make' | 'model' | 'year' = 'make';
  chartInstance: any;
  selectedRows: IRow[] = [];
  showChartPopup = false;

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridApi.selectAll();
    this.syncSelectionWithGridOrder();
  }

  calculateCounts() {
  this.totalCount = this.rowData.length;
  this.electricCount = this.rowData.filter(r => r.electric === true).length;
  this.nonElectricCount = this.rowData.filter(r => r.electric === false).length;
}

applyElectricFilter(type: 'ALL' | 'ELECTRIC' | 'NON_ELECTRIC') {
  this.electricFilter = type;
  this.gridApi.onFilterChanged();
}


isExternalFilterPresent() {
  return this.electricFilter !== 'ALL';
}

doesExternalFilterPass(node: any) {
  if (this.electricFilter === 'ELECTRIC') {
    return node.data.electric === true;
  }

  if (this.electricFilter === 'NON_ELECTRIC') {
    return node.data.electric === false;
  }

  return true;
}



  onRowDragEnter() {
    this.gridApi.applyColumnState({ defaultState: { sort: null } });
  }

  onSelectionChanged() {
    this.syncSelectionWithGridOrder();
  }

  onSortChanged() {
    this.syncSelectionWithGridOrder();
  }

  onRowDragEnd() {
    this.syncSelectionWithGridOrder();
  }

  private syncSelectionWithGridOrder() {
    const ordered: IRow[] = [];
    this.gridApi.forEachNodeAfterFilterAndSort(node => {
      if (node.isSelected() && node.data) {
        ordered.push(node.data);
      }
    });
    this.selectedRows = ordered;
  }

  onChartInit(ec: any) {
    this.chartInstance = ec;
  }

  private download(url: string, name: string) {
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
  }

  // downloadPNG() {
  //   if (!this.chartInstance) return;
  //   this.download(
  //     this.chartInstance.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: '#fff' }),
  //     'chart.png'
  //   );
  // }

  // downloadSVG() {
  //   if (!this.chartInstance) return;
  //   this.download(
  //     this.chartInstance.getDataURL({ type: 'svg' }),
  //     'chart.svg'
  //   );
  // }

  // downloadCSV() {
  //   this.gridApi.exportDataAsCsv({
  //     onlySelected: true,
  //     fileName: 'chart-data.csv'
  //   });
  // }

  openChart() {
    if (!this.selectedRows.length) return;
    this.chartOptions = this.chartService.buildChart(this.selectedRows, 'line',this.xField,this.currentY);
    this.showChartPopup = true;
    setTimeout(() => this.chartInstance?.resize(), 150);
  }

  onChartTypeChange(type: any) {
    this.chartType = type;
    this.chartOptions = this.chartService.buildChart(
      this.selectedRows,
      this.chartType,
      this.xField,
      this.currentY
    );
  }

onAxisChange(e: { 
  x: 'make' | 'model' | 'year';
  y: ('price' | 'rating')[];
}) {
  this.xField = e.x;
  this.currentY = e.y;

  this.chartOptions = this.chartService.buildChart(
    this.selectedRows,
    this.chartType,
    this.xField,
    this.currentY
  );
}


  

}