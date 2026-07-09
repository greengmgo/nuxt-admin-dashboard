<script setup>
const props = defineProps({ data: { type: Array, required: true } })

const allocated = computed(() => props.data.filter(d => d[2] === 1).map(d => [d[0], d[1]]))
const unallocated = computed(() => props.data.filter(d => d[2] === 0).map(d => [d[0], d[1]]))

const option = computed(() => ({
  tooltip: { formatter: p => `Score: ${p.data[0]}<br/>Preferences: ${p.data[1]}` },
  legend: { data: ['Allocated', 'Not Allocated'], bottom: 0 },
  grid: { left: 40, right: 20, top: 20, bottom: 40, containLabel: true },
  xAxis: { type: 'value', name: 'Score', min: 380, max: 860 },
  yAxis: { type: 'value', name: 'Preferences', min: 0, max: 8 },
  series: [
    { name: 'Allocated', type: 'scatter', data: allocated.value, itemStyle: { color: '#0071e3', opacity: 0.6 }, symbolSize: 7 },
    { name: 'Not Allocated', type: 'scatter', data: unallocated.value, itemStyle: { color: '#ff3b30', opacity: 0.4 }, symbolSize: 7 },
  ],
}))
</script>

<template>
  <VChart :option="option" autoresize style="height:320px" />
</template>