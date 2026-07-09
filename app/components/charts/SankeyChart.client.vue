<script setup>
const props = defineProps({ data: { type: Object, required: true } })

const option = computed(() => ({
  tooltip: { trigger: 'item', triggerOn: 'mousemove' },
  series: [{
    type: 'sankey',
    layout: 'none',
    emphasis: { focus: 'adjacency' },
    data: props.data.nodes,
    links: props.data.links,
    lineStyle: { color: 'gradient', curveness: 0.5 },
    label: { color: '#1d1d1f', fontSize: 12 },
  }],
}))
</script>

<template>
  <VChart :option="option" autoresize style="height:320px" />
</template>