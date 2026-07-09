<script setup>
const props = defineProps({
  data: { type: Array, required: true },
  xKey: { type: String, default: 'round' },
  series: { type: Array, required: true }, // [{ key, name, color }]
})

const option = computed(() => ({
  tooltip: { trigger: 'axis' },
  legend: { bottom: 0, data: props.series.map(s => s.name) },
  grid: { left: 40, right: 20, top: 20, bottom: 40, containLabel: true },
  xAxis: { type: 'category', data: props.data.map(d => d[props.xKey]), axisLabel: { fontSize: 11 } },
  yAxis: { type: 'value', axisLabel: { fontSize: 11 } },
  series: props.series.map(s => ({
    name: s.name,
    type: 'bar',
    data: props.data.map(d => d[s.key]),
    itemStyle: { color: s.color, borderRadius: [3, 3, 0, 0] },
    barMaxWidth: 32,
  })),
}))
</script>

<template>
  <VChart :option="option" autoresize style="height:320px" />
</template>