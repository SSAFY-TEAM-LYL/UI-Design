<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: 'Planning',
  },
})
</script>

<template>
  <section class="panel">
    <div class="page-head">
      <div>
        <span class="eyebrow">{{ status }}</span>
        <h2>{{ title }}</h2>
        <p class="muted">{{ description }}</p>
      </div>
    </div>

    <div class="grid cols-2">
      <article class="card">
        <span class="eyebrow">Main 연결 상태</span>
        <h3>아직 Main API 없음</h3>
        <p class="muted">기능 자체는 UI 후보로 남기고, 실제 병합 우선순위는 문제/게시판/인증/관리자 기능 뒤에 둡니다.</p>
      </article>
      <article class="card">
        <span class="eyebrow">Next action</span>
        <h3>계약 정의 후 구현</h3>
        <p class="muted">Service-Back endpoint와 DTO가 정해지면 현재 Vue route에 API 모듈을 붙이면 됩니다.</p>
      </article>
    </div>
  </section>
</template>
