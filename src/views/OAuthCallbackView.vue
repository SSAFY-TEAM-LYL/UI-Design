<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const statusMessage = ref('OAuth 인증 정보를 처리하고 있습니다.')
const errorMessage = ref('')

onMounted(async () => {
  const code = route.query.code
  if (!code) {
    errorMessage.value = 'OAuth code가 없습니다.'
    return
  }

  try {
    await auth.exchangeOAuthCode(code)
    const redirect = sessionStorage.getItem('oauthRedirectAfterLogin') || '/dashboard'
    sessionStorage.removeItem('oauthRedirectAfterLogin')
    statusMessage.value = '로그인 완료. 이동합니다.'
    router.push(redirect)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'OAuth 로그인 처리에 실패했습니다.'
  }
})
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <span class="eyebrow">OAuth callback</span>
      <h1>로그인 처리</h1>
      <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
      <p v-else class="message">{{ statusMessage }}</p>
    </section>
  </main>
</template>
