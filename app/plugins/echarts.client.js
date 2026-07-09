import VueECharts from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import {
  BarChart, LineChart, PieChart, ScatterChart,
  FunnelChart, RadarChart, SankeyChart, HeatmapChart,
} from 'echarts/charts'
import {
  GridComponent, TooltipComponent, LegendComponent,
  TitleComponent, VisualMapComponent, DataZoomComponent,
} from 'echarts/components'

use([
  CanvasRenderer,
  BarChart, LineChart, PieChart, ScatterChart,
  FunnelChart, RadarChart, SankeyChart, HeatmapChart,
  GridComponent, TooltipComponent, LegendComponent,
  TitleComponent, VisualMapComponent, DataZoomComponent,
])

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('VChart', VueECharts)
})