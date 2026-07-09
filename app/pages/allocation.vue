<script setup>
import { applicantsPerRound, funnelData } from '../../data/mock.js'

const columns = [
  { id: 'round', accessorKey: 'round', header: 'Round' },
  { id: 'applicants', accessorKey: 'applicants', header: 'Applicants' },
  { id: 'allocated', accessorKey: 'allocated', header: 'Allocated' },
  { id: 'rate', accessorKey: 'rate', header: 'Rate' },
]

const rows = applicantsPerRound.map(r => ({
  ...r,
  rate: `${((r.allocated / r.applicants) * 100).toFixed(1)}%`,
}))

const barSeries = [
  { key: 'applicants', name: 'Applicants', color: '#42a1ec' },
  { key: 'allocated', name: 'Allocated', color: '#0071e3' },
]
</script>

<template>
  <UDashboardNavbar title="Allocation Overview" />

  <div class="p-6 space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <UCard>
        <template #header><span class="text-sm font-semibold">Applicants vs Allocated by Round</span></template>
        <ChartsBarChart :data="applicantsPerRound" x-key="round" :series="barSeries" />
      </UCard>
      <UCard>
        <template #header><span class="text-sm font-semibold">Allocation Pipeline</span></template>
        <ChartsFunnelChart :data="funnelData" />
      </UCard>
    </div>

    <UCard>
      <template #header><span class="text-sm font-semibold">Round Summary</span></template>
      <UTable :columns="columns" :data="rows">
        <template #rate-cell="{ row }">
          <span :class="parseFloat(row.original.rate) >= 95 ? 'text-green-600 font-medium' : 'text-orange-500'">
            {{ row.original.rate }}
          </span>
        </template>
      </UTable>
    </UCard>
  </div>
</template>