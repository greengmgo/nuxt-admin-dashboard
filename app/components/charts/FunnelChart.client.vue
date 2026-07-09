<script setup>
const props = defineProps({ data: { type: Array, required: true } })

const option = computed(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c}' },
  color: ['#0071e3', '#42a1ec', '#6ec0f5', '#a8d8f8', '#d4edfc'],
  series: [{
    type: 'funnel',
    left: '10%', width: '80%',
    minSize: '10%', maxSize: '100%',
    sort: 'descending',
    gap: 4,
    label: { show: true, position: 'inside', color: '#fff', fontSize: 12 },
    data: props.data,
  }],
}))
</script>

<template>
  <VChart :option="option" autoresize style="height:320px" />
</template>