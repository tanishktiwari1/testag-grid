import { Component, Input, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxEchartsModule } from 'ngx-echarts';
import type { EChartsOption } from 'echarts';

type ChartType = 'line' | 'bar' | 'area' | 'stacked';
type XAxisField = 'make' | 'model' | 'year';
type YAxisField = 'price' | 'rating';

@Component({
  standalone: true,
  selector: 'app-chart-popup',
  imports: [CommonModule, FormsModule, NgxEchartsModule],
  templateUrl: './chart-popup.html'
})
export class ChartPopup implements AfterViewInit {

  @Input() options!: EChartsOption;

  @Output() close = new EventEmitter<void>();
  @Output() chartTypeChange = new EventEmitter<ChartType>();
  @Output() axisChange = new EventEmitter<{
    x: XAxisField;
    y: YAxisField[];
  }>();

  chartTypes: ChartType[] = ['line', 'bar', 'area', 'stacked'];
  chartType: ChartType = 'line';

  xField: XAxisField = 'make';
  showPrice = true;
  showRating = true;

  private chart: any;

  ngAfterViewInit() {
    setTimeout(() => this.chart?.resize(), 50);
  }

  onChartInit(ec: any) {
    this.chart = ec;
    setTimeout(() => ec.resize(), 50);
  }

  setChartType(type: ChartType) {
    this.chartType = type;
    this.chartTypeChange.emit(type);
  }

  emitAxisChange() {
    const y: YAxisField[] = [];
    if (this.showPrice) y.push('price');
    if (this.showRating) y.push('rating');
    if (!y.length) return;

    this.axisChange.emit({
      x: this.xField,
      y
    });
  }

  download(type: 'png' | 'svg') {
    if (!this.chart) return;
    const url = this.chart.getDataURL({ type, backgroundColor: '#fff' });
    const a = document.createElement('a');
    a.href = url;
    a.download = `chart.${type}`;
    a.click();
  }
}
