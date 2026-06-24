<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const nickname = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const errorMessage = ref('')

const handleSignup = async () => {
  errorMessage.value = ''
  if (!email.value || !nickname.value || !password.value) {
    errorMessage.value = '필수 정보를 모두 입력해주세요.'
    return
  }
  if (password.value !== confirmPassword.value) {
    errorMessage.value = '비밀번호가 일치하지 않습니다.'
    return
  }

  loading.value = true
  try {
    await auth.signup({ email: email.value, nickname: nickname.value, password: password.value })
    router.push('/dashboard')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '회원가입에 실패했습니다.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <span class="eyebrow">POST /auth/signup</span>
      <h1>회원가입</h1>
      <p class="muted">가입 후 accessToken을 저장하고 앱으로 이동합니다.</p>

      <form class="form" @submit.prevent="handleSignup">
        <div class="form-field">
          <label for="signup-email">이메일</label>
          <input id="signup-email" v-model="email" type="email" autocomplete="email" />
        </div>
        <div class="form-field">
          <label for="signup-nickname">닉네임</label>
          <input id="signup-nickname" v-model="nickname" type="text" />
        </div>
        <div class="form-field">
          <label for="signup-password">비밀번호</label>
          <input id="signup-password" v-model="password" type="password" autocomplete="new-password" />
        </div>
        <div class="form-field">
          <label for="signup-confirm">비밀번호 확인</label>
          <input id="signup-confirm" v-model="confirmPassword" type="password" autocomplete="new-password" />
        </div>
        <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
        <button type="submit" class="btn primary" :disabled="loading">
          {{ loading ? '가입 중' : '가입하기' }}
        </button>
      </form>

      <p class="auth-links">
        <RouterLink to="/login">로그인</RouterLink>
        <RouterLink to="/login">처음으로</RouterLink>
      </p>
    </section>
  </main>
</template>
