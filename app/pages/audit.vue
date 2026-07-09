<script setup>
import { auditLog } from '../../data/mock.js'

const columns = [
  { id: 'id', accessorKey: 'id', header: '#' },
  { id: 'operator', accessorKey: 'operator', header: 'Operator' },
  { id: 'action', accessorKey: 'action', header: 'Action' },
  { id: 'target', accessorKey: 'target', header: 'Target' },
  { id: 'time', accessorKey: 'time', header: 'Time' },
  { id: 'status', accessorKey: 'status', header: 'Status' },
]

const statusColor = { success: 'success', warning: 'warning', error: 'error' }
</script>

<template>
  <UDashboardNavbar title="Audit Log" />

  <div class="p-6">
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold">Operation History</span>
          <UBadge :label="`${auditLog.length} records`" color="neutral" variant="subtle" />
        </div>
      </template>

      <UTable :columns="columns" :data="auditLog">
        <template #status-cell="{ row }">
          <UBadge
            :label="row.original.status"
            :color="statusColor[row.original.status]"
            variant="subtle"
            size="xs"
          />
        </template>
      </UTable>
    </UCard>
  </div>
</template>