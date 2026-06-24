<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const LEVEL_XP = 8420
const LEVEL_MAX = 10000
const levelPercent = Math.round((LEVEL_XP / LEVEL_MAX) * 100)

const weekDays = [
  { day: '월', done: true },
  { day: '화', done: true },
  { day: '수', done: true },
  { day: '목', done: true },
  { day: '금', done: true },
  { day: '토', done: false },
  { day: '일', done: false },
]

const overviewCards = [
  { label: 'SOLVED', value: '86', helper: '+3 오늘', tone: 'green', icon: '✓' },
  { label: 'SUBMIT', value: '214', helper: '+12 주간', tone: 'purple', icon: '↗' },
  { label: 'ACC.RATE', value: '62%', helper: '평균+8%', tone: 'blue', icon: '%' },
  { label: 'RANK', value: '#23', helper: '주간', tone: 'gold', icon: '◎' },
  { label: 'AI GEN', value: '1,284', helper: '총 생성', tone: 'teal', icon: '▣' },
  { label: 'PENDING', value: '7', helper: '검증대기', tone: 'red', icon: '!' },
]

const submissionData = [
  { day: '월', count: 4 },
  { day: '화', count: 7 },
  { day: '수', count: 3 },
  { day: '목', count: 9 },
  { day: '금', count: 6 },
  { day: '토', count: 12 },
  { day: '일', count: 8 },
]

const difficultyData = [
  { name: 'Easy', value: 43, tone: 'green' },
  { name: 'Medium', value: 31, tone: 'purple' },
  { name: 'Hard', value: 12, tone: 'red' },
]

const algorithmData = [
  { type: 'DP', count: 18 },
  { type: 'BFS', count: 14 },
  { type: 'DFS', count: 12 },
  { type: 'Graph', count: 10 },
  { type: 'Sort', count: 22 },
  { type: 'Dijkstra', count: 6 },
]

const recommendedProblems = [
  { id: '#011', title: 'Island Path Finder', type: 'DFS/BFS', diff: 'Medium', tone: 'purple' },
  { id: '#012', title: 'Minimum Cable Network', type: 'MST', diff: 'Hard', tone: 'red' },
  { id: '#014', title: 'Coin Strategy', type: 'DP', diff: 'Medium', tone: 'purple' },
]

const recentSubmissionRows = [
  { id: 'SUB-4821', title: 'Island Path Finder', lang: 'Python', result: 'Accepted', resultKey: 'accepted', time: '124ms', memory: '18MB' },
  { id: 'SUB-4820', title: 'Coin Strategy', lang: 'JavaScript', result: 'Wrong Answer', resultKey: 'wrong', time: '-', memory: '-' },
  { id: 'SUB-4818', title: 'Log Reordering', lang: 'Java', result: 'Accepted', resultKey: 'accepted', time: '88ms', memory: '24MB' },
  { id: 'SUB-4815', title: 'Minimum Cable Network', lang: 'Python', result: 'TLE', resultKey: 'tle', time: '-', memory: '-' },
]

const chartFrame = {
  width: 260,
  height: 100,
  pad: { top: 8, right: 8, bottom: 24, left: 24 },
}

const chartInner = computed(() => ({
  width: chartFrame.width - chartFrame.pad.left - chartFrame.pad.right,
  height: chartFrame.height - chartFrame.pad.top - chartFrame.pad.bottom,
}))

const gridLines = computed(() =>
  [0, 0.5, 1].map((factor) => ({
    factor,
    y: chartFrame.pad.top + chartInner.value.height * (1 - factor),
  })),
)

const areaChart = computed(() => {
  const maxValue = Math.max(...submissionData.map((item) => item.count))
  const xs = submissionData.map((_, index) => chartFrame.pad.left + (index / (submissionData.length - 1)) * chartInner.value.width)
  const ys = submissionData.map((item) => chartFrame.pad.top + chartInner.value.height - (item.count / maxValue) * chartInner.value.height)
  const linePath = xs.map((x, index) => `${index === 0 ? 'M' : 'L'}${x},${ys[index]}`).join(' ')
  const areaPath = `${linePath} L${xs[xs.length - 1]},${chartFrame.pad.top + chartInner.value.height} L${xs[0]},${chartFrame.pad.top + chartInner.value.height} Z`

  return {
    linePath,
    areaPath,
    dots: xs.map((x, index) => ({ day: submissionData[index].day, x, y: ys[index] })),
    yLabels: [
      { value: 0, y: chartFrame.pad.top + chartInner.value.height },
      { value: maxValue, y: chartFrame.pad.top + 4 },
    ],
    xLabels: submissionData.map((item, index) => ({ day: item.day, x: xs[index] })),
  }
})

const barChart = computed(() => {
  const maxValue = Math.max(...algorithmData.map((item) => item.count))
  const gap = chartInner.value.width / algorithmData.length
  const barWidth = gap * 0.55

  return algorithmData.map((item, index) => {
    const barHeight = (item.count / maxValue) * chartInner.value.height
    const x = chartFrame.pad.left + gap * index + (gap - barWidth) / 2

    return {
      ...item,
      height: barHeight,
      width: barWidth,
      x,
      y: chartFrame.pad.top + chartInner.value.height - barHeight,
      labelX: x + barWidth / 2,
    }
  })
})

const makeDonutSlice = (startAngle, sweep, tone) => {
  const center = 50
  const outerRadius = 38
  const innerRadius = 22
  const endAngle = startAngle + sweep
  const largeArc = sweep > Math.PI ? 1 : 0
  const outerStart = {
    x: center + outerRadius * Math.cos(startAngle),
    y: center + outerRadius * Math.sin(startAngle),
  }
  const outerEnd = {
    x: center + outerRadius * Math.cos(endAngle),
    y: center + outerRadius * Math.sin(endAngle),
  }
  const innerStart = {
    x: center + innerRadius * Math.cos(startAngle),
    y: center + innerRadius * Math.sin(startAngle),
  }
  const innerEnd = {
    x: center + innerRadius * Math.cos(endAngle),
    y: center + innerRadius * Math.sin(endAngle),
  }

  return {
    tone,
    d: `M${outerStart.x},${outerStart.y} A${outerRadius},${outerRadius} 0 ${largeArc},1 ${outerEnd.x},${outerEnd.y} L${innerEnd.x},${innerEnd.y} A${innerRadius},${innerRadius} 0 ${largeArc},0 ${innerStart.x},${innerStart.y} Z`,
  }
}

const donutSlices = computed(() => {
  const total = difficultyData.reduce((sum, item) => sum + item.value, 0)

  return difficultyData.reduce(
    (acc, item) => {
      const sweep = (item.value / total) * 2 * Math.PI
      return {
        angle: acc.angle + sweep,
        slices: [...acc.slices, makeDonutSlice(acc.angle, sweep, item.tone)],
      }
    },
    { angle: -Math.PI / 2, slices: [] },
  ).slices
})
</script>

<template>
  <div class="dashboard-shell">
    <section class="dashboard-player panel" aria-label="플레이어 상태">
      <div class="dashboard-titlebar">
        <span>★ PLAYER STATUS</span>
        <span>2026.06 SEASON</span>
      </div>

      <div class="dashboard-player-body">
        <div class="level-badge">
          <span>LV</span>
          <strong>12</strong>
        </div>

        <div class="level-summary">
          <h2>유개발 <span>[ 실버 ]</span></h2>
          <p>NEXT LV ▸ {{ (LEVEL_MAX - LEVEL_XP).toLocaleString() }} XP</p>
          <div class="duo-progress">
            <span class="duo-progress-fill" :style="{ width: `${levelPercent}%` }" />
          </div>
          <div class="level-xp-row">
            <span>{{ LEVEL_XP.toLocaleString() }} XP</span>
            <span>{{ LEVEL_MAX.toLocaleString() }} XP</span>
          </div>
        </div>

        <div class="weekly-log">
          <p>WEEKLY LOG</p>
          <div class="weekly-grid">
            <div v-for="item in weekDays" :key="item.day" class="weekly-day" :class="{ complete: item.done }">
              <span>{{ item.done ? '♨' : item.day }}</span>
              <small>{{ item.day }}</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <RouterLink to="/problems" class="daily-quest-card" aria-label="오늘의 퀘스트로 이동">
      <span class="daily-icon">◎</span>
      <span class="daily-copy">
        <strong>▸ DAILY QUEST</strong>
        <small>Island Path Finder — DFS/BFS · Medium</small>
      </span>
      <span class="daily-button">도전</span>
    </RouterLink>

    <section class="dashboard-section" aria-labelledby="overview-title">
      <div class="dashboard-section-title purple">
        <span aria-hidden="true" />
        <h2 id="overview-title">OVERVIEW</h2>
      </div>

      <div class="overview-grid">
        <article v-for="card in overviewCards" :key="card.label" class="overview-card" :class="`tone-${card.tone}`">
          <div>
            <span>{{ card.label }}</span>
            <b>{{ card.icon }}</b>
          </div>
          <strong>{{ card.value }}</strong>
          <p>{{ card.helper }}</p>
        </article>
      </div>
    </section>

    <section class="dashboard-section" aria-labelledby="analytics-title">
      <div class="dashboard-section-title green">
        <span aria-hidden="true" />
        <h2 id="analytics-title">ANALYTICS</h2>
      </div>

      <div class="analytics-grid">
        <article class="chart-panel">
          <h3>▸ 7일 제출 기록</h3>
          <svg class="line-chart" :viewBox="`0 0 ${chartFrame.width} ${chartFrame.height}`" role="img" aria-label="7일 제출 기록">
            <line
              v-for="line in gridLines"
              :key="line.factor"
              :x1="chartFrame.pad.left"
              :x2="chartFrame.width - chartFrame.pad.right"
              :y1="line.y"
              :y2="line.y"
            />
            <path class="area-fill" :d="areaChart.areaPath" />
            <path class="line-stroke" :d="areaChart.linePath" />
            <circle v-for="dot in areaChart.dots" :key="dot.day" :cx="dot.x" :cy="dot.y" r="3" />
            <text v-for="label in areaChart.xLabels" :key="label.day" :x="label.x" y="96" text-anchor="middle">
              {{ label.day }}
            </text>
            <text v-for="label in areaChart.yLabels" :key="label.value" :x="chartFrame.pad.left - 4" :y="label.y" text-anchor="end">
              {{ label.value }}
            </text>
          </svg>
        </article>

        <article class="chart-panel">
          <h3>▸ 난이도 분포</h3>
          <div class="donut-layout">
            <svg class="donut-chart" viewBox="0 0 100 100" role="img" aria-label="난이도 분포">
              <path v-for="slice in donutSlices" :key="slice.d" :class="`tone-${slice.tone}`" :d="slice.d" />
            </svg>
            <div class="donut-legend">
              <div v-for="item in difficultyData" :key="item.name" :class="`tone-${item.tone}`">
                <span aria-hidden="true" />
                <b>{{ item.name }}</b>
                <strong>{{ item.value }}</strong>
              </div>
            </div>
          </div>
        </article>

        <article class="chart-panel">
          <h3>▸ 알고리즘 유형</h3>
          <svg class="bar-chart" :viewBox="`0 0 ${chartFrame.width} ${chartFrame.height}`" role="img" aria-label="알고리즘 유형">
            <line
              v-for="line in gridLines"
              :key="line.factor"
              :x1="chartFrame.pad.left"
              :x2="chartFrame.width - chartFrame.pad.right"
              :y1="line.y"
              :y2="line.y"
            />
            <g v-for="bar in barChart" :key="bar.type">
              <rect :x="bar.x" :y="bar.y" :width="bar.width" :height="bar.height" />
              <text :x="bar.labelX" y="96" text-anchor="middle">{{ bar.type }}</text>
            </g>
          </svg>
        </article>
      </div>
    </section>

    <section class="dashboard-section" aria-labelledby="activity-title">
      <div class="dashboard-section-title gold">
        <span aria-hidden="true" />
        <h2 id="activity-title">ACTIVITY</h2>
      </div>

      <div class="activity-grid">
        <article class="activity-panel recommended-panel">
          <h3>★ 추천 퀘스트</h3>
          <div class="recommended-list">
            <RouterLink v-for="problem in recommendedProblems" :key="problem.id" to="/problems" class="recommended-row">
              <span>{{ problem.id }}</span>
              <strong>{{ problem.title }}</strong>
              <small :class="`tone-${problem.tone}`">{{ problem.diff }}</small>
            </RouterLink>
          </div>
        </article>

        <article class="activity-panel submissions-panel">
          <div class="activity-panel-head">
            <h3>▸ 최근 제출</h3>
            <RouterLink to="/submissions">전체보기 →</RouterLink>
          </div>
          <div class="submission-table-wrap">
            <table class="submission-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>문제</th>
                  <th>언어</th>
                  <th>결과</th>
                  <th>시간</th>
                  <th>메모리</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in recentSubmissionRows" :key="row.id">
                  <td>{{ row.id }}</td>
                  <td>{{ row.title }}</td>
                  <td>{{ row.lang }}</td>
                  <td><span :class="`result-${row.resultKey}`">{{ row.result }}</span></td>
                  <td>{{ row.time }}</td>
                  <td>{{ row.memory }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
