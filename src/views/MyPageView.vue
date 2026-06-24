<script setup>
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const nickname = ref('')
const loading = ref(false)
const message = ref('')
const errorMessage = ref('')

onMounted(async () => {
  const profile = auth.user || (await auth.refreshProfile())
  nickname.value = profile?.nickname || ''
})

const saveProfile = async () => {
  const nextNickname = nickname.value.trim()
  if (!nextNickname) {
    errorMessage.value = '닉네임을 입력해주세요.'
    return
  }

  loading.value = true
  message.value = ''
  errorMessage.value = ''
  try {
    await auth.updateProfile({ nickname: nextNickname })
    message.value = '프로필을 저장했습니다.'
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '프로필 저장에 실패했습니다.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="panel statement">
    <div class="page-head">
      <div>
        <span class="eyebrow">GET /members/me</span>
        <h2>마이페이지</h2>
        <p class="muted">Pinia auth store와 members API 경계를 확인하는 화면입니다.</p>
      </div>
    </div>

    <form class="form" @submit.prevent="saveProfile">
      <div class="form-field">
        <label for="profile-email">이메일</label>
        <input id="profile-email" :value="auth.user?.email || ''" type="email" disabled />
      </div>
      <div class="form-field">
        <label for="profile-nickname">닉네임</label>
        <input id="profile-nickname" v-model="nickname" type="text" />
      </div>
      <p v-if="message" class="message success">{{ message }}</p>
      <p v-if="errorMessage" class="message error">{{ errorMessage }}</p>
      <button type="submit" class="btn primary" :disabled="loading">
        {{ loading ? '저장 중' : '저장' }}
      </button>
    </form>
  </section>
</template>
