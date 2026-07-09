<script setup>
import {
  overview, applicantsPerRound, districtDistribution,
  sankeyData, radarData, funnelData, scatterData, scoreDistribution,
} from '../../data/mock.js'

const statCards = [
  { label: 'Total Applicants', value: overview.totalApplicants.toLocaleString(), icon: 'i-lucide-users', color: 'text-[#0071e3]' },
  { label: 'Allocated', value: overview.totalAllocated.toLocaleString(), icon: 'i-lucide-check-circle', color: 'text-[#34c759]' },
  { label: 'Allocation Rate', value: `${overview.allocationRate}%`, icon: 'i-lucide-percent', color: 'text-[#ff9500]' },
  { label: 'Total Rounds', value: overview.totalRounds, icon: 'i-lucide-layers', color: 'text-[#86868b]' },
]

const barSeries = [
  { key: 'applicants', name: 'Applicants', color: '#42a1ec' },
  { key: 'allocated', name: 'Allocated', color: '#0071e3' },
]

const pieOption = computed(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0, type: 'scroll' },
  color: ['#0071e3', '#42a1ec', '#6ec0f5', '#34c759', '#ff9500', '#86868b'],
  series: [{
    type: 'pie', radius: ['40%', '68%'],
    data: districtDistribution,
    label: { show: false },
    emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold' } },
  }],
}))
</script>

<template>
  <UDashboardNavbar title="Analytics Dashboard">
    <template #right>
      <UBadge label="Mock Data" color="neutral" variant="subtle" />
    </template>
  </UDashboardNavbar>

  <div class="p-6 space-y-6">
    <!-- Stat Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <UCard v-for="s in statCards" :key="s.label" class="text-center">
        <UIcon :name="s.icon" class="text-2xl mb-2" :class="s.color" />
        <div class="text-2xl font-bold text-[#1d1d1f]">{{ s.value }}</div>
        <div class="text-xs text-[#86868b] mt-1">{{ s.label }}</div>
      </UCard>
    </div>

    <!-- Bar + Pie -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <UCard>
        <template #header><span class="text-sm font-semibold">Applicants by Round</span></template>
        <ChartsBarChart :data="applicantsPerRound" x-key="round" :series="barSeries" />
      </UCard>
      <UCard>
        <template #header><span class="text-sm font-semibold">District Distribution</span></template>
        <ClientOnly><VChart :option="pieOption" autoresize style="height:320px" /></ClientOnly>
      </UCard>
    </div>

    <!-- Score dist + Scatter -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <UCard>
        <template #header><span class="text-sm font-semibold">Score Distribution</span></template>
        <ChartsBarChart
          :data="scoreDistribution"
          x-key="range"
          :series="[{ key: 'count', name: 'Applicants', color: '#0071e3' }]"
        />
      </UCard>
      <UCard>
        <template #header><span class="text-sm font-semibold">Score vs Preferences (Scatter)</span></template>
        <ChartsScatterChart :data="scatterData" />
      </UCard>
    </div>

    <!-- Sankey + Radar -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <UCard>
        <template #header><span class="text-sm font-semibold">Round → School Flow (Sankey)</span></template>
        <ChartsSankeyChart :data="sankeyData" />
      </UCard>
      <UCard>
        <template #header><span class="text-sm font-semibold">School Performance (Radar)</span></template>
        <ChartsRadarChart :data="radarData" />
      </UCard>
    </div>

    <!-- Funnel -->
    <UCard>
      <template #header><span class="text-sm font-semibold">Allocation Pipeline (Funnel)</span></template>
      <ChartsFunnelChart :data="funnelData" />
    </UCard>
  </div>
</template>