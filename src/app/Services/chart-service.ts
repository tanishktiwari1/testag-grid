import type { EChartsOption, SeriesOption } from 'echarts';
import { Injectable } from '@angular/core';
import type { IRow } from '../app.component';

@Injectable({ providedIn: 'root' })
export class ChartService {

  buildChart(
    rows: IRow[],
    chartType: 'line' | 'bar' | 'area' | 'stacked',
    xField: 'make' | 'model' | 'year',
    yFields: ('price' | 'rating')[]
  ): EChartsOption {

    if (!rows.length) return { series: [] };

    const isArea = chartType === 'area';
    const isStacked = chartType === 'stacked';

    const mainType =
      isArea ? 'line' :
      isStacked ? 'bar' :
      chartType;

const series: SeriesOption[] = [];

if (yFields.includes('price')) {
  series.push({
    name: 'Price',
    type: mainType,
    data: rows.map(r => r.price),
    stack: isStacked ? 'total' : undefined,
    smooth: mainType === 'line',
    areaStyle: isArea ? { opacity: 0.5 } : undefined,
    emphasis: { focus: 'series' }
  });
}

if (yFields.includes('rating')) {
  series.push({
    name: 'Rating',
    type: mainType,
    data: rows.map(r => r.rating),
    yAxisIndex: 1,
    stack: isStacked ? 'total' : undefined,
    smooth: mainType === 'line',
    areaStyle: isArea ? { opacity: 0.25 } : undefined,
    emphasis: { focus: 'series' }
  });
}


    const xAxisData = rows.map(r => {
  switch (xField) {
    case 'year':
      return String(r.year);
    case 'model':
      return r.model;
    case 'make':
    default:
      return r.make;
  }
});


    return {
      tooltip: { trigger: 'axis' },

      legend: { top: 8 },

      grid: {
        left: 60,
        right: 60,
        top: 50,
        bottom: 40,
        containLabel: true
      },

xAxis: {
  type: 'category',
  data: xAxisData,

  axisLine: {
    show: true,
    lineStyle: { color: '#444', width: 1 }
  },

  axisTick: {
    show: true,
    alignWithLabel: true
  },

  axisLabel: {
    color: '#333'
  }
},

      yAxis: [
        {
          type: 'value',
          name: 'Price ($)',

          axisLine: {
            show: true,
            lineStyle: { color: '#5470C6', width: 1 }
          },

          axisTick: { show: true },

          axisLabel: {
            formatter: (v: number) => `$${v / 1000}k`
          },

          splitLine: {
            show: true,
            lineStyle: { type: 'dashed', color: '#ddd' }
          }
        },
        {
          type: 'value',
          name: 'Rating',
          min: 0,
          max: 5,
          interval: 1,
          position: 'right',

          axisLine: {
            show: true,
            lineStyle: { color: '#91CC75', width: 1 }
          },

          axisTick: { show: true },

          splitLine: { show: false }
        }
      ],

      series
    };
  }
}
