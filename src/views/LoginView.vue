<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { apiBaseUrl } from '@/api'
import AqLogo from '@/components/AqLogo.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)
const canRestoreDeletedMember = ref(false)
const rememberMe = ref(true)
const showPassword = ref(false)

const leftStats = [
  { label: 'TODAY NEW QUESTS', value: 12, tone: 'green' },
  { label: 'AI PIPELINES', value: 3, tone: 'purple' },
  { label: 'COMMUNITY CLEARS', value: 28, tone: 'gold' },
]
const displayedStats = ref(leftStats.map(() => 0))

const STAT_COUNT_DELAY_MS = 420
const STAT_COUNT_DURATION_MS = 2400
const STAT_COUNT_STAGGER_MS = 160

let statAnimationTimeout = 0
const statIntervals = []

const setFinalStats = () => {
  displayedStats.value = leftStats.map((stat) => stat.value)
}

const cancelStatCounter = () => {
  if (statAnimationTimeout) {
    window.clearTimeout(statAnimationTimeout)
    statAnimationTimeout = 0
  }

  while (statIntervals.length > 0) {
    const intervalId = statIntervals.pop()
    window.clearInterval(intervalId)
  }
}

const startStatCounter = () => {
  if (typeof window === 'undefined') {
    setFinalStats()
    return
  }

  cancelStatCounter()
  displayedStats.value = leftStats.map(() => 0)

  leftStats.forEach((stat, index) => {
    const stepDelay = Math.max(64, Math.round(STAT_COUNT_DURATION_MS / stat.value))

    const startTimer = window.setTimeout(() => {
      let currentValue = 0
      const intervalId = window.setInterval(() => {
        currentValue += 1
        displayedStats.value = displayedStats.value.map((value, valueIndex) =>
          valueIndex === index ? Math.min(currentValue, stat.value) : value,
        )

        if (currentValue < stat.value) return
        window.clearInterval(intervalId)
      }, stepDelay)

      statIntervals.push(intervalId)
    }, index * STAT_COUNT_STAGGER_MS)

    statIntervals.push(startTimer)
  })
}

watch(
  () => route.query.error,
  (error) => {
    if (!error) return
    canRestoreDeletedMember.value = String(error).toUpperCase() === 'DELETED_MEMBER'
    errorMessage.value = canRestoreDeletedMember.value
      ? '탈퇴 처리된 계정입니다. 계정 복구 후 다시 이용할 수 있습니다.'
      : 'OAuth 로그인에 실패했습니다.'
  },
  { immediate: true },
)

const handleLogin = async () => {
  errorMessage.value = ''
  canRestoreDeletedMember.value = false
  if (!email.value || !password.value) {
    errorMessage.value = '이메일과 비밀번호를 모두 입력해주세요.'
    return
  }

  loading.value = true
  try {
    await auth.login(email.value, password.value)
    router.push(route.query.redirect || '/dashboard')
  } catch (error) {
    canRestoreDeletedMember.value = error.response?.data?.code === 'DELETED_MEMBER'
    errorMessage.value = error.response?.data?.message || '로그인에 실패했습니다.'
  } finally {
    loading.value = false
  }
}

const startOAuth = (provider) => {
  sessionStorage.setItem('oauthRedirectAfterLogin', route.query.redirect || '/dashboard')
  window.location.href = `${apiBaseUrl}/oauth2/authorization/${provider}`
}

const showUnsupportedGithub = () => {
  errorMessage.value = '현재 Main OAuth 계약은 Google/Kakao만 지원합니다. GitHub 연동은 백엔드 provider 추가 후 연결할 수 있습니다.'
}

const showUnsupportedPasswordReset = () => {
  errorMessage.value = '비밀번호 찾기 API는 아직 Main에 구현되어 있지 않습니다. 탈퇴 계정은 로그인 실패 안내에서 계정 복구로 이동할 수 있습니다.'
}

const restoreRoute = () => ({
  name: 'account-restore',
  query: email.value.trim() ? { email: email.value.trim() } : {},
})

onMounted(() => {
  statAnimationTimeout = window.setTimeout(startStatCounter, STAT_COUNT_DELAY_MS)
})

onBeforeUnmount(() => {
  cancelStatCounter()
})
</script>

<template>
  <main class="login-screen">
    <section class="login-side" aria-label="알고퀘스트 소개">
      <RouterLink to="/login" class="login-brand" aria-label="로그인">
        <span class="login-brand-mark" aria-hidden="true">
          <AqLogo class="login-brand-emblem" />
        </span>
        <span class="login-brand-text">
          알고퀘스트
          <small>▶ ALGO QUEST</small>
        </span>
      </RouterLink>

      <div class="login-status">
        <span class="status-dot" aria-hidden="true" />
        <strong>MULTI-AGENT PIPELINE ACTIVE</strong>
      </div>

      <div class="login-copy">
        <p>WELCOME</p>
        <h1>BACK, HERO</h1>
        <span>AI가 생성하고 검증한 알고리즘 퀘스트가 기다리고 있습니다.</span>
      </div>

      <dl class="login-stats">
        <div v-for="(stat, index) in leftStats" :key="stat.label">
          <dt>{{ stat.label }}</dt>
          <dd class="login-stat-value" :class="`tone-${stat.tone}`">
            {{ displayedStats[index] }}
          </dd>
        </div>
      </dl>

      <blockquote class="login-quote">
        <p>"하루 한 문제씩 꾸준히 푸는 것이 알고리즘 실력 향상의 가장 빠른 길입니다."</p>
        <footer>- 알고퀘스트 학습 가이드</footer>
      </blockquote>
    </section>

    <section class="login-stage" aria-label="로그인">
      <div class="login-window">
        <div class="login-window-title">■ PLAYER LOGIN</div>

        <div class="login-window-body">
          <div class="login-socials">
            <button type="button" class="social-login primary-social" @click="showUnsupportedGithub">
              <span class="social-icon">GH</span>
              <strong>GitHub으로 로그인</strong>
            </button>
            <button type="button" class="social-login" @click="startOAuth('google')">
              <span class="google-mark">G</span>
              <strong>Google로 로그인</strong>
            </button>
            <button type="button" class="social-login kakao-social" @click="startOAuth('kakao')">
              <span class="social-icon">K</span>
              <strong>Kakao로 로그인</strong>
            </button>
          </div>

          <div class="login-divider"><span>OR</span></div>

          <form class="login-form" @submit.prevent="handleLogin">
            <label class="login-field" for="login-email">
              <span>▶ EMAIL</span>
              <input
                id="login-email"
                v-model="email"
                type="email"
                autocomplete="email"
                placeholder="hero@quest.com"
              />
            </label>

            <label class="login-field" for="login-password">
              <span>
                ▶ PASSWORD
                <button type="button" class="forgot-password-btn" @click="showUnsupportedPasswordReset">
                  비밀번호 찾기
                </button>
              </span>
              <div class="password-box">
                <input
                  id="login-password"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="current-password"
                  placeholder="••••••••"
                />
                <button type="button" aria-label="비밀번호 보기 전환" @click="showPassword = !showPassword">
                  {{ showPassword ? 'HIDE' : 'SHOW' }}
                </button>
              </div>
            </label>

            <label class="remember-row">
              <input v-model="rememberMe" type="checkbox" />
              <span>로그인 상태 유지</span>
            </label>

            <div v-if="errorMessage" class="message error login-error">
              {{ errorMessage }}
              <RouterLink v-if="canRestoreDeletedMember" :to="restoreRoute()" class="btn">계정 복구</RouterLink>
            </div>

            <button type="submit" class="enter-quest-btn" :disabled="loading">
              <span>{{ loading ? 'ENTERING...' : 'ENTER QUEST' }}</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p class="login-bottom-link">
            계정이 없으신가요?
            <RouterLink to="/signup">회원가입</RouterLink>
          </p>
        </div>
      </div>
    </section>
  </main>
</template>
