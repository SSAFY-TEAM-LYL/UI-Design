<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { createBoardPost } from '@/api/board'

const route = useRoute()
const router = useRouter()

const categories = [
  { value: 'FREE', label: '자유' },
  { value: 'QUESTION', label: '질문' },
  { value: 'NOTICE', label: '공지' },
]

const category = ref(route.query.category || 'FREE')
const title = ref('')
const content = ref('')
const loading = ref(false)
const errorMessage = ref('')

const categoryLabel = computed(() => categories.find((item) => item.value === category.value)?.label || '자유')

const submitPost = async () => {
  const nextTitle = title.value.trim()
  const nextContent = content.value.trim()
  if (!nextTitle || !nextContent) {
    errorMessage.value = '제목과 내용을 모두 입력해주세요.'
    return
  }

  loading.value = true
  errorMessage.value = ''
  try {
    const created = await createBoardPost({
      category: category.value,
      title: nextTitle,
      content: nextContent,
    })
    router.push(`/board/${created.id}`)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '게시글 작성에 실패했습니다.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="panel statement">
    <div class="page-head">
      <div>
        <span class="eyebrow">POST /boards</span>
        <h2>게시글 작성</h2>
        <p class="muted">{{ categoryLabel }} 게시판에 글을 작성합니다.</p>
      </div>
    </div>

    <form class="form" @submit.prevent="submitPost">
      <div class="form-field">
        <label for="write-category">분류</label>
        <select id="write-category" v-model="category">
          <option v-for="item in categories" :key="item.value" :value="item.value">{{ item.label }}</option>
        </select>
      </div>
      <div class="form-field">
        <label for="write-title">제목</label>
        <input id="write-title" v-model="title" type="text" />
      </div>
      <div class="form-field">
        <label for="write-content">내용</label>
        <textarea id="write-content" v-model="content" rows="12" />
      </div>
      <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
      <div class="inline-actions">
        <button type="submit" class="btn primary" :disabled="loading">
          {{ loading ? '작성 중' : '작성 완료' }}
        </button>
        <button type="button" class="btn" @click="router.push('/board')">취소</button>
      </div>
    </form>
  </section>
</template>
