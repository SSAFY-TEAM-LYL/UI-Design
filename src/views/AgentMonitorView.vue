<script setup>
import { agentRuns, agentSteps } from '@/data/uiFeatureMocks'

const summaryCards = [
  { label: 'Running', value: '1', status: 'running' },
  { label: 'Pending', value: '7', status: 'needs_revision' },
  { label: 'Completed', value: '284', status: 'passed' },
  { label: 'Failed', value: '12', status: 'failed' },
  { label: 'Avg Time', value: '2m18s', status: 'pending' },
]

const statusLabel = {
  pending: 'Pending',
  running: 'Running',
  passed: 'Passed',
  failed: 'Failed',
  needs_revision: 'Needs Revision',
}
</script>

<template>
  <section class="feature-page">
    <header class="feature-hero panel">
      <div>
        <span class="eyebrow">■ AGENT MONITOR</span>
        <h2>LangGraph 검증 파이프라인</h2>
        <p>문제 생성 후 statement, 제약, 솔루션, 테스트케이스, 난이도, 최종 리뷰 단계를 관찰하는 운영 화면입니다.</p>
      </div>
      <div class="hero-stats">
        <div v-for="card in summaryCards.slice(0, 3)" :key="card.label" class="mini-stat">
          <strong>{{ card.value }}</strong>
          <span>{{ card.label }}</span>
        </div>
      </div>
    </header>

    <section class="grid cols-3">
      <article v-for="card in summaryCards" :key="card.label" class="card">
        <span class="eyebrow">PIPELINE</span>
        <h3>{{ card.label }}</h3>
        <div class="dashboard-number" :class="`status-${card.status}`">{{ card.value }}</div>
      </article>
    </section>

    <section class="pipeline-window">
      <header>AGT-2026-001 · Island Path Finder</header>
      <div class="pipeline-flow">
        <article v-for="step in agentSteps" :key="step.name" class="agent-node">
          <strong>{{ step.label }}</strong>
          <span :class="`status-${step.status}`">{{ statusLabel[step.status] }}</span>
          <small class="muted">{{ step.name }}</small>
        </article>
      </div>
    </section>

    <section class="panel settings-section">
      <div class="settings-section-title">
        <span class="eyebrow">■ EXECUTION LOGS</span>
        <h3>최근 실행</h3>
      </div>
      <div class="agent-log">
        <article v-for="run in agentRuns" :key="run.id" class="agent-run">
          <div class="run-header">
            <strong>{{ run.id }}</strong>
            <span class="pill" :class="`status-${run.status}`">{{ statusLabel[run.status] }}</span>
          </div>
          <h3>{{ run.title }}</h3>
          <p class="muted">{{ run.step }} · {{ run.duration }}</p>
        </article>
      </div>
    </section>
  </section>
</template>
