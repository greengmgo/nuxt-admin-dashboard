<script setup>
const navItems = [
  { label: 'Dashboard', icon: 'i-lucide-layout-dashboard', to: '/' },
  { label: 'Allocation', icon: 'i-lucide-git-branch', to: '/allocation' },
  { label: 'Audit Log', icon: 'i-lucide-clipboard-list', to: '/audit' },
]
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar>
      <template #header>
        <div class="flex items-center gap-2 px-2">
          <div class="w-8 h-8 rounded-lg bg-[#0071e3] flex items-center justify-center">
            <UIcon name="i-lucide-bar-chart-2" class="text-white text-sm" />
          </div>
          <span class="font-semibold text-sm text-[#1d1d1f]">Admin Dashboard</span>
        </div>
      </template>

      <UDashboardSidebarCollapsible label="Navigation" :default-open="true">
        <UNavigationMenu
          orientation="vertical"
          :items="navItems"
          class="w-full"
        />
      </UDashboardSidebarCollapsible>

      <template #footer>
        <div class="px-3 py-2 text-xs text-[#86868b]">
          Demo v1.0 · Mock Data
        </div>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel class="overflow-y-auto">
      <slot />
    </UDashboardPanel>
  </UDashboardGroup>
</template>