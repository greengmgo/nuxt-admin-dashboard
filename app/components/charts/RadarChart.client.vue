<script setup>
const props = defineProps({ data: { type: Object, required: true } })

const colors = ['#0071e3', '#34c759', '#ff9500']

const option = computed(() => ({
  tooltip: {},
  legend: { data: props.data.schools.map(s => s.name), bottom: 0 },
  radar: {
    indicator: props.data.indicators,
    splitArea: { areaStyle: { color: ['#f5f5f7', '#fff', '#f5f5f7', '#fff', '#f5f5f7'] } },
  },
  series: [{
    type: 'radar',
    data: props.data.schools.map((s, i) => ({
      name: s.name,
      value: s.values,
      lineStyle: { color: colors[i] },
      itemStyle: { color: colors[i] },
      areaStyle: { color: colors[i], opacity: 0.15 },
    })),
  }],
}))
</script>

<template>
  <VChart :option="option" autoresize style="height:320px" />
</template>