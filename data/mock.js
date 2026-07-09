// Mock data — extracted from a production matching platform
// All values are anonymized and randomized

export const overview = {
  totalApplicants: 36318,
  totalAllocated: 28945,
  allocationRate: 79.7,
  totalRounds: 10,
  totalPreferences: 223624,
}

// Bar chart — applicants per round
export const applicantsPerRound = [
  { round: 'Round 1', applicants: 142, allocated: 142 },
  { round: 'Round 2', applicants: 5280, allocated: 5210 },
  { round: 'Round 3', applicants: 5430, allocated: 5157 },
  { round: 'Round 4', applicants: 380, allocated: 351 },
  { round: 'Round 5', applicants: 240, allocated: 208 },
  { round: 'Round 6', applicants: 12800, allocated: 11800 },
  { round: 'Round 7', applicants: 9200, allocated: 7980 },
  { round: 'Round 8', applicants: 2100, allocated: 1855 },
  { round: 'Round 9', applicants: 5300, allocated: 4982 },
]

// Pie chart — district distribution
export const districtDistribution = [
  { name: 'District A', value: 8240 },
  { name: 'District B', value: 7130 },
  { name: 'District C', value: 6820 },
  { name: 'District D', value: 5940 },
  { name: 'District E', value: 4880 },
  { name: 'District F', value: 3308 },
]

// Score distribution — bar chart
export const scoreDistribution = [
  { range: '400-450', count: 320 },
  { range: '450-500', count: 890 },
  { range: '500-550', count: 2140 },
  { range: '550-600', count: 4380 },
  { range: '600-650', count: 7620 },
  { range: '650-700', count: 9840 },
  { range: '700-750', count: 6430 },
  { range: '750-800', count: 3280 },
  { range: '800-850', count: 1418 },
]

// Sankey — allocation flow (round → school)
export const sankeyData = {
  nodes: [
    { name: 'Round 2' }, { name: 'Round 3' }, { name: 'Round 6' }, { name: 'Round 7' },
    { name: 'School A' }, { name: 'School B' }, { name: 'School C' },
    { name: 'School D' }, { name: 'School E' }, { name: 'Not Allocated' },
  ],
  links: [
    { source: 'Round 2', target: 'School A', value: 1820 },
    { source: 'Round 2', target: 'School B', value: 1640 },
    { source: 'Round 2', target: 'School C', value: 1750 },
    { source: 'Round 3', target: 'School A', value: 980 },
    { source: 'Round 3', target: 'School B', value: 2100 },
    { source: 'Round 3', target: 'School D', value: 2077 },
    { source: 'Round 6', target: 'School A', value: 3200 },
    { source: 'Round 6', target: 'School C', value: 4100 },
    { source: 'Round 6', target: 'School E', value: 2900 },
    { source: 'Round 6', target: 'Not Allocated', value: 1600 },
    { source: 'Round 7', target: 'School B', value: 2800 },
    { source: 'Round 7', target: 'School D', value: 3100 },
    { source: 'Round 7', target: 'Not Allocated', value: 1770 },
  ],
}

// Radar — school profile comparison
export const radarData = {
  indicators: [
    { name: 'Allocation Rate', max: 100 },
    { name: 'Score Avg', max: 100 },
    { name: 'Plan Fulfillment', max: 100 },
    { name: 'Preference Coverage', max: 100 },
    { name: 'Competitiveness', max: 100 },
  ],
  schools: [
    { name: 'School A', values: [95, 88, 100, 76, 92] },
    { name: 'School B', values: [82, 74, 96, 68, 78] },
    { name: 'School C', values: [76, 65, 88, 82, 71] },
  ],
}

// Funnel — allocation pipeline
export const funnelData = [
  { name: 'Total Applicants', value: 36318 },
  { name: 'With Valid Preferences', value: 34210 },
  { name: 'Met Score Threshold', value: 31480 },
  { name: 'Matched to School', value: 28945 },
  { name: 'Confirmed Enrolled', value: 28102 },
]

// Heatmap — allocation activity by hour × weekday
export const heatmapData = (() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const data = []
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      const peak = (d < 5 && h >= 9 && h <= 18)
      data.push([h, d, peak ? Math.floor(Math.random() * 800 + 200) : Math.floor(Math.random() * 100)])
    }
  }
  return { days, data }
})()

// Scatter — score vs preference count
export const scatterData = Array.from({ length: 200 }, () => {
  const score = Math.floor(Math.random() * 450 + 400)
  const prefs = Math.floor(Math.random() * 7 + 1)
  const allocated = score > 580 || prefs >= 5
  return [score, prefs, allocated ? 1 : 0]
})

// Audit log
export const auditLog = [
  { id: 1, operator: 'admin', action: 'Run Draft — Round 6', target: 'All Schools', time: '2026-06-18 09:23:41', status: 'success' },
  { id: 2, operator: 'admin', action: 'Confirm Allocation — Round 6', target: 'School A', time: '2026-06-18 10:05:12', status: 'success' },
  { id: 3, operator: 'planner', action: 'Update Plan — Round 7', target: 'School B', time: '2026-06-18 11:30:08', status: 'success' },
  { id: 4, operator: 'admin', action: 'Revoke Draft — Round 7', target: 'All Schools', time: '2026-06-18 13:14:55', status: 'warning' },
  { id: 5, operator: 'admin', action: 'Run Draft — Round 7', target: 'All Schools', time: '2026-06-18 13:45:22', status: 'success' },
  { id: 6, operator: 'planner', action: 'Set Score Line — Round 6', target: 'School C', time: '2026-06-19 08:58:33', status: 'success' },
  { id: 7, operator: 'admin', action: 'Withdraw — Round 3', target: 'Applicant #10482', time: '2026-06-19 10:22:17', status: 'warning' },
  { id: 8, operator: 'admin', action: 'Export Results — Round 6', target: 'District A', time: '2026-06-19 15:03:44', status: 'success' },
]