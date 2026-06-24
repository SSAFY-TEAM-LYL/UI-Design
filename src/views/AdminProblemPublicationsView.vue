<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  fetchProblemBankProblems,
  publishProblem,
  unpublishProblem,
} from '@/api/adminProblemPublications'

const PAGE_SIZE = 20

const problems = ref([])
const loading = ref(true)
const currentPage = ref(0)
const hasNextPage = ref(false)
const actionProblemId = ref(null)
const errorMessage = ref('')
const successMessage = ref('')

const visiblePage = computed(() => currentPage.value + 1)
const pageNumbers = computed(() => {
  const pageCount = visiblePage.value + (hasNextPage.value ? 1 : 0)
  return Array.from({ length: pageCount }, (_, index) => index)
})

const formatDate = (value) => {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleDateString('ko-KR')
}

const formatTimeLimit = (value) => (value ? `${value}ms` : '-')

const setProblemPublished = (problemId, published) => {
  problems.value = problems.value.map((problem) =>
    problem.id === problemId ? { ...problem, published } : problem,
  )
}

const getErrorMessage = (error, fallback) => {
  if (error.response?.status === 503) return '문제 저장소에 연결할 수 없습니다.'
  return error.response?.data?.message || fallback
}

const loadProblems = async (page = 0) => {
  loading.value = true
  errorMessage.value = ''
  try {
    const response = await fetchProblemBankProblems({ page, size: PAGE_SIZE })
    problems.value = response.items || []
    currentPage.value = response.page ?? page
    hasNextPage.value = !!response.hasNext
  } catch (error) {
    errorMessage.value = getErrorMessage(error, '등록 가능한 문제 목록을 불러오지 못했습니다.')
  } finally {
    loading.value = false
  }
}

const publish = async (problem) => {
  actionProblemId.value = problem.id
  errorMessage.value = ''
  successMessage.value = ''
  try {
    await publishProblem({ problemId: problem.id })
    setProblemPublished(problem.id, true)
    successMessage.value = '문제를 공개 등록했습니다.'
  } catch (error) {
    errorMessage.value = getErrorMessage(error, '문제 공개 등록에 실패했습니다.')
  } finally {
    actionProblemId.value = null
  }
}

const unpublish = async (problem) => {
  actionProblemId.value = problem.id
  errorMessage.value = ''
  successMessage.value = ''
  try {
    await unpublishProblem(problem.id)
    setProblemPublished(problem.id, false)
    successMessage.value = '문제를 공개 목록에서 제외했습니다.'
  } catch (error) {
    errorMessage.value = getErrorMessage(error, '문제 공개 해제에 실패했습니다.')
  } finally {
    actionProblemId.value = null
  }
}

onMounted(() => loadProblems())
</script>

<template>
  <section class="panel">
    <div class="page-head">
      <div>
        <span class="eyebrow">Admin contract</span>
        <h2>문제 공개 관리</h2>
        <p class="muted">Service-Back 문제 bank에서 가져온 문제를 공개 목록에 등록하거나 해제합니다.</p>
      </div>
      <span class="pill">GET /admin/problem-bank/problems</span>
    </div>

    <p v-if="successMessage" class="message success">{{ successMessage }}</p>
    <p v-if="errorMessage && !loading" class="message error">{{ errorMessage }}</p>

    <div v-if="loading" class="message">문제 bank를 불러오는 중입니다.</div>

    <div v-else class="table-list">
      <div v-for="problem in problems" :key="problem.id" class="board-row admin-row">
        <div>
          <span class="pill">{{ problem.published ? '공개' : '미공개' }}</span>
          <h3>{{ problem.title }}</h3>
          <p class="muted">
            {{ problem.id }} · {{ formatTimeLimit(problem.timeLimitMs) }} · {{ formatDate(problem.createdAt) }}
          </p>
        </div>
        <button
          v-if="problem.published"
          type="button"
          class="btn danger"
          :disabled="actionProblemId === problem.id"
          @click="unpublish(problem)"
        >
          {{ actionProblemId === problem.id ? '처리 중' : '공개 해제' }}
        </button>
        <button
          v-else
          type="button"
          class="btn primary"
          :disabled="actionProblemId === problem.id"
          @click="publish(problem)"
        >
          {{ actionProblemId === problem.id ? '처리 중' : '공개 등록' }}
        </button>
      </div>
    </div>

    <div v-if="problems.length" class="pagination">
      <button type="button" class="btn" :disabled="currentPage === 0" @click="loadProblems(currentPage - 1)">
        이전
      </button>
      <button
        v-for="page in pageNumbers"
        :key="page"
        type="button"
        class="btn"
        :class="{ primary: currentPage === page }"
        @click="loadProblems(page)"
      >
        {{ page + 1 }}
      </button>
      <button type="button" class="btn" :disabled="!hasNextPage" @click="loadProblems(currentPage + 1)">
        다음
      </button>
    </div>
  </section>
</template>
