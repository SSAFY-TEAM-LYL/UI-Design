<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchProblem } from '@/api/problems'

const route = useRoute()

const problem = ref(null)
const loading = ref(true)
const errorMessage = ref('')

const problemId = computed(() => route.params.problemId)

const samples = computed(() => (Array.isArray(problem.value?.samples) ? problem.value.samples : []))
const constraints = computed(() => {
  const value = problem.value?.constraints
  if (!value) return []
  if (Array.isArray(value)) {
    return value.map(formatConstraint).filter(Boolean)
  }
  return String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
})

const formatConstraint = (constraint) => {
  if (!constraint) return ''
  if (typeof constraint === 'string') return constraint
  const range = [constraint.minValue, constraint.maxValue]
    .filter((value) => value !== null && value !== undefined && value !== '')
    .join(' ~ ')
  return [constraint.name, range, constraint.description].filter(Boolean).join(': ')
}

const sampleInput = (sample) => sample?.input ?? sample?.inputText ?? ''
const sampleOutput = (sample) => sample?.output ?? sample?.expectedOutput ?? ''
const formatTimeLimit = (value) => (value ? `${value}ms` : '-')

const loadProblem = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    problem.value = await fetchProblem(problemId.value)
  } catch (error) {
    problem.value = null
    errorMessage.value = error.response?.data?.message || '문제를 불러오지 못했습니다.'
  } finally {
    loading.value = false
  }
}

onMounted(loadProblem)
watch(problemId, loadProblem)
</script>

<template>
  <section class="panel statement">
    <RouterLink to="/problems" class="back-link">문제 목록으로</RouterLink>

    <div v-if="loading" class="message">문제를 불러오는 중입니다.</div>
    <div v-else-if="errorMessage" class="message error">
      {{ errorMessage }}
      <button type="button" class="btn" @click="loadProblem">다시 시도</button>
    </div>

    <article v-else-if="problem">
      <header class="detail-header">
        <div>
          <span class="pill">#{{ problem.id }}</span>
          <h2>{{ problem.title }}</h2>
        </div>
        <div class="metric compact">
          <strong>{{ formatTimeLimit(problem.timeLimitMs) }}</strong>
          <span>시간 제한</span>
        </div>
      </header>

      <section class="statement-section">
        <h3>문제 설명</h3>
        <p class="pre-line">{{ problem.description }}</p>
      </section>

      <section class="statement-section">
        <h3>입력</h3>
        <p class="pre-line">{{ problem.inputFormat || '-' }}</p>
      </section>

      <section class="statement-section">
        <h3>출력</h3>
        <p class="pre-line">{{ problem.outputFormat || '-' }}</p>
      </section>

      <section class="statement-section">
        <h3>제약</h3>
        <ul v-if="constraints.length" class="simple-list">
          <li v-for="constraint in constraints" :key="constraint">{{ constraint }}</li>
        </ul>
        <p v-else class="muted">-</p>
      </section>

      <section class="statement-section">
        <h3>예시</h3>
        <div v-if="samples.length" class="sample-list">
          <div v-for="(sample, index) in samples" :key="index" class="sample-grid">
            <div>
              <h4>입력 {{ index + 1 }}</h4>
              <pre>{{ sampleInput(sample) }}</pre>
            </div>
            <div>
              <h4>출력 {{ index + 1 }}</h4>
              <pre>{{ sampleOutput(sample) }}</pre>
            </div>
          </div>
        </div>
        <p v-else class="muted">-</p>
      </section>
    </article>
  </section>
</template>
