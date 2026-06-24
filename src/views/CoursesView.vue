<script setup>
import { computed, ref } from 'vue'
import { courses } from '@/data/uiFeatureMocks'

const selectedCourseId = ref(courses[0]?.id || '')
const openModule = ref(0)

const selectedCourse = computed(
  () => courses.find((course) => course.id === selectedCourseId.value) || courses[0],
)

const completedLessons = computed(
  () => selectedCourse.value.lessons.filter((lesson) => lesson.status === 'completed').length,
)

const selectCourse = (courseId) => {
  selectedCourseId.value = courseId
  openModule.value = 0
}

const statusLabel = {
  completed: '완료',
  'in-progress': '진행중',
  locked: '잠김',
}
</script>

<template>
  <section class="feature-page">
    <header class="feature-hero panel">
      <div>
        <span class="eyebrow">■ COURSE MAP</span>
        <h2>학습 코스</h2>
        <p>문제 풀이와 CS 개념을 코스 단위로 묶은 화면입니다. Main에는 아직 API가 없어 mock UI로 유지합니다.</p>
      </div>
      <div class="hero-stats">
        <div class="mini-stat"><strong>{{ courses.length }}</strong><span>COURSES</span></div>
        <div class="mini-stat"><strong>{{ selectedCourse.progress }}%</strong><span>ACTIVE</span></div>
        <div class="mini-stat"><strong>{{ selectedCourse.minutes }}m</strong><span>TIME</span></div>
      </div>
    </header>

    <div class="settings-layout">
      <aside class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">■ ROUTES</span>
          <h3>코스 선택</h3>
        </div>

        <button
          v-for="course in courses"
          :key="course.id"
          type="button"
          class="course-card"
          :class="{ active: selectedCourseId === course.id }"
          @click="selectCourse(course.id)"
        >
          <div class="course-header">
            <span class="pill">{{ course.tag }}</span>
            <strong>{{ course.progress }}%</strong>
          </div>
          <h3>{{ course.title }}</h3>
          <div class="duo-progress"><span class="duo-progress-fill" :style="{ width: `${course.progress}%` }" /></div>
        </button>
      </aside>

      <section class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">▶ {{ selectedCourse.tag }}</span>
          <h3>{{ selectedCourse.title }}</h3>
        </div>

        <div class="grid cols-3">
          <div class="metric compact"><strong>{{ selectedCourse.progress }}%</strong><span>완료율</span></div>
          <div class="metric compact"><strong>{{ completedLessons }}</strong><span>완료 레슨</span></div>
          <div class="metric compact"><strong>{{ selectedCourse.lessons.length }}</strong><span>전체 레슨</span></div>
        </div>

        <div class="lesson-list">
          <button
            v-for="lesson in selectedCourse.lessons"
            :key="lesson.title"
            type="button"
            class="lesson-item"
            :class="{ locked: lesson.status === 'locked' }"
            :disabled="lesson.status === 'locked'"
          >
            <span>
              <strong>{{ lesson.title }}</strong>
              <span class="muted"> · {{ lesson.type }} · {{ lesson.duration }}분</span>
            </span>
            <span class="pill">{{ statusLabel[lesson.status] }}</span>
          </button>
        </div>
      </section>
    </div>
  </section>
</template>
