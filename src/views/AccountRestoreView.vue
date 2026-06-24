<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const email = ref(route.query.email || '')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const restoreAccount = async () => {
  errorMessage.value = ''
  if (!email.value || !password.value) {
    errorMessage.value = '이메일과 비밀번호를 입력해주세요.'
    return
  }

  loading.value = true
  try {
    await auth.restoreDeletedMember(email.value, password.value)
    router.push('/dashboard')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '계정 복구에 실패했습니다.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <span class="eyebrow">POST /auth/restore</span>
      <h1>탈퇴 계정 복구</h1>
      <p class="muted">Service-Front의 복구 route와 같은 경로를 사용합니다.</p>

      <form class="form" @submit.prevent="restoreAccount">
        <div class="form-field">
          <label for="restore-email">이메일</label>
          <input id="restore-email" v-model="email" type="email" autocomplete="email" />
        </div>
        <div class="form-field">
          <label for="restore-password">비밀번호</label>
          <input id="restore-password" v-model="password" type="password" autocomplete="current-password" />
        </div>
        <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
        <button type="submit" class="btn primary" :disabled="loading">
          {{ loading ? '복구 중' : '계정 복구' }}
        </button>
      </form>

      <p class="auth-links">
        <RouterLink to="/login">로그인</RouterLink>
        <RouterLink to="/login">처음으로</RouterLink>
      </p>
    </section>
  </main>
</template>
