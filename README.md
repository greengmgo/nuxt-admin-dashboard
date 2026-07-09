# Nuxt 4 Analytics Dashboard

![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js)
![Vue](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js)
![Nuxt UI](https://img.shields.io/badge/Nuxt_UI-v4-0071e3)
![ECharts](https://img.shields.io/badge/ECharts-6-AA344D)

A production-extracted admin dashboard with complex data visualization, built with Nuxt 4 + Nuxt UI v4 + ECharts.

> Extracted from a large-scale matching platform processing **36,000+ applicants** and **220,000+ preference records** across 10 allocation rounds.

---

## ✨ Features

- **8 chart types** — Sankey flow, funnel, radar, bar, pie, scatter, heatmap, line
- **3 pages** — Analytics dashboard, Allocation overview, Audit log
- **Role-based layout** — sidebar navigation with Dashboard primitives
- **Audit trail** — full operation history with status badges
- **Mock data** — zero backend required, runs out of the box
- **Responsive** — adapts to mobile and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Nuxt 4 + Vue 3 |
| UI Components | @nuxt/ui v4 (125+ components) |
| Charts | ECharts 6 + vue-echarts |
| Styling | Tailwind CSS v4 |
| Data | Mock data (no backend) |

> Production version uses Prisma 7 + PostgreSQL 14 + Nitro API

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/nuxt-admin-dashboard.git
cd nuxt-admin-dashboard

# Install
pnpm install

# Dev
pnpm dev
```

Open http://localhost:3000

---

## 📁 Project Structure

```
├── app/
│   ├── components/charts/   # Reusable ECharts components
│   │   ├── BarChart.vue
│   │   ├── FunnelChart.vue
│   │   ├── RadarChart.vue
│   │   ├── SankeyChart.vue
│   │   └── ScatterChart.vue
│   ├── layouts/default.vue  # Dashboard layout with sidebar
│   ├── pages/
│   │   ├── index.vue        # Analytics dashboard
│   │   ├── allocation.vue   # Allocation overview
│   │   └── audit.vue        # Audit log
│   └── plugins/echarts.js   # ECharts setup
├── data/mock.js             # All mock data (anonymized)
└── nuxt.config.ts
```

---

## 📊 Screenshots

*(Add screenshots here after first run)*

---

## 📄 License

MIT