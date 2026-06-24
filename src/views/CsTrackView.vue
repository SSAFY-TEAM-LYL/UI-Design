<script setup>
import { RouterLink } from 'vue-router'
import { csTracks } from '@/data/uiFeatureMocks'

const totals = {
  tracks: csTracks.length,
  solved: csTracks.reduce((sum, track) => sum + track.solved, 0),
  quests: csTracks.reduce((sum, track) => sum + track.total, 0),
}
</script>

<template>
  <section class="feature-page">
    <header class="feature-hero panel">
      <div>
        <span class="eyebrow">■ CS TRACK</span>
        <h2>컴퓨터 과학 퀘스트 맵</h2>
        <p>운영체제, 네트워크, 데이터베이스, 보안 개념을 문제 풀이 흐름과 연결한 UI-Design 전용 학습 트랙입니다.</p>
      </div>
      <div class="hero-stats">
        <div class="mini-stat"><strong>{{ totals.tracks }}</strong><span>TRACKS</span></div>
        <div class="mini-stat"><strong>{{ totals.solved }}</strong><span>SOLVED</span></div>
        <div class="mini-stat"><strong>{{ totals.quests }}</strong><span>QUESTS</span></div>
      </div>
    </header>

    <div class="grid cols-2">
      <article v-for="track in csTracks" :key="track.id" class="track-card">
        <div class="track-header">
          <span class="eyebrow">▶ {{ track.id }}</span>
          <span class="pill">{{ track.solved }}/{{ track.total }}</span>
        </div>
        <h3>{{ track.title }}</h3>
        <p class="muted">{{ track.description }}</p>

        <div class="duo-progress" aria-label="진행률">
          <span class="duo-progress-fill" :style="{ width: `${track.progress}%`, background: track.color }" />
        </div>

        <div class="stack-list">
          <div><strong>진행률</strong><span>{{ track.progress }}%</span></div>
          <div><strong>보상</strong><span>{{ track.reward }}</span></div>
        </div>

        <div class="quest-list">
          <div v-for="quest in track.quests" :key="quest" class="quest-item">
            <strong>{{ quest }}</strong>
            <RouterLink to="/problems" class="btn">문제 보기</RouterLink>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
