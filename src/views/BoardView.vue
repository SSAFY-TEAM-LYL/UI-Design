<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { fetchBoardPosts } from '@/api/board'

const PAGE_SIZE = 10
const route = useRoute()
const router = useRouter()

const categories = [
  { value: '', label: '전체' },
  { value: 'NOTICE', label: '공지' },
  { value: 'FREE', label: '자유' },
  { value: 'QUESTION', label: '질문' },
]

const posts = ref([])
const loading = ref(true)
const errorMessage = ref('')
const currentPage = ref(1)
const hasNextPage = ref(false)
const pageCursors = ref([null])

const selectedCategory = computed(() => {
  const category = route.query.category
  return categories.some((item) => item.value === category) ? category : ''
})

const selectedCategoryLabel = computed(() => {
  return categories.find((item) => item.value === selectedCategory.value)?.label || '전체'
})

const writeTo = computed(() => ({
  name: 'board-write',
  query: selectedCategory.value ? { category: selectedCategory.value } : {},
}))

const pageNumbers = computed(() => {
  const pageCount = currentPage.value + (hasNextPage.value ? 1 : 0)
  return Array.from({ length: pageCount }, (_, index) => index + 1)
})

const categoryLabel = (category) => {
  return categories.find((item) => item.value === category)?.label || category
}

const changeCategory = (category) => {
  router.push({ name: 'board', query: category ? { category } : {} })
}

const resetPagination = () => {
  currentPage.value = 1
  hasNextPage.value = false
  pageCursors.value = [null]
}

const loadPosts = async (page = 1) => {
  const cursor = page === 1 ? null : pageCursors.value[page - 1]
  if (page > 1 && cursor === undefined) return

  loading.value = true
  errorMessage.value = ''
  try {
    const response = await fetchBoardPosts({ category: selectedCategory.value, cursor, size: PAGE_SIZE })
    posts.value = response.items || []
    currentPage.value = page
    hasNextPage.value = !!response.hasNext
    if (response.hasNext) {
      const nextCursors = [...pageCursors.value]
      nextCursors[page] = response.nextCursor
      pageCursors.value = nextCursors
    }
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '게시글을 불러오지 못했습니다.'
  } finally {
    loading.value = false
  }
}

onMounted(() => loadPosts())

watch(
  () => route.query.category,
  () => {
    resetPagination()
    loadPosts(1)
  },
)
</script>

<template>
  <section class="panel">
    <div class="page-head">
      <div>
        <span class="eyebrow">GET /boards</span>
        <h2>커뮤니티</h2>
        <p class="muted">공지, 자유 글, 질문을 Service API 구조로 표시합니다.</p>
      </div>
      <RouterLink :to="writeTo" class="btn primary">글쓰기</RouterLink>
    </div>

    <div class="category-tabs" aria-label="게시판 카테고리">
      <button
        v-for="category in categories"
        :key="category.label"
        type="button"
        class="btn"
        :class="{ primary: selectedCategory === category.value }"
        @click="changeCategory(category.value)"
      >
        {{ category.label }}
      </button>
    </div>

    <div v-if="loading" class="message">게시글을 불러오는 중입니다.</div>
    <div v-else-if="errorMessage" class="message error">{{ errorMessage }}</div>

    <template v-else>
      <div v-if="posts.length" class="table-list">
        <RouterLink v-for="post in posts" :key="post.id" :to="`/board/${post.id}`" class="board-row">
          <div>
            <span class="pill">{{ post.categoryLabel || categoryLabel(post.category) }}</span>
            <h3>{{ post.title }}</h3>
            <p class="muted">{{ post.author }} · {{ post.date }} · 댓글 {{ post.comments || 0 }}</p>
          </div>
          <div class="metric compact">
            <strong>{{ post.views || 0 }}</strong>
            <span>조회</span>
          </div>
        </RouterLink>
      </div>

      <div v-else class="message">
        {{ selectedCategoryLabel }} 게시판에 아직 작성된 글이 없습니다.
        <RouterLink :to="writeTo" class="btn">첫 글 작성</RouterLink>
      </div>

      <div v-if="posts.length" class="pagination">
        <button type="button" class="btn" :disabled="currentPage === 1" @click="loadPosts(currentPage - 1)">
          이전
        </button>
        <button
          v-for="page in pageNumbers"
          :key="page"
          type="button"
          class="btn"
          :class="{ primary: currentPage === page }"
          @click="loadPosts(page)"
        >
          {{ page }}
        </button>
        <button type="button" class="btn" :disabled="!hasNextPage" @click="loadPosts(currentPage + 1)">
          다음
        </button>
      </div>
    </template>
  </section>
</template>
