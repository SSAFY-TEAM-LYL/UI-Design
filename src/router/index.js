import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'root',
      redirect: { name: 'login' },
    },
    {
      path: '/dashboard',
      name: 'main',
      component: () => import('@/views/MainView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/signup',
      name: 'signup',
      component: () => import('@/views/SignupView.vue'),
    },
    {
      path: '/account/restore',
      name: 'account-restore',
      component: () => import('@/views/AccountRestoreView.vue'),
    },
    {
      path: '/oauth/callback',
      name: 'oauth-callback',
      component: () => import('@/views/OAuthCallbackView.vue'),
    },
    {
      path: '/mypage',
      name: 'mypage',
      component: () => import('@/views/MyPageView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/problems',
      name: 'problems',
      component: () => import('@/views/ProblemListView.vue'),
    },
    {
      path: '/problems/:problemId',
      name: 'problem-detail',
      component: () => import('@/views/ProblemDetailView.vue'),
      props: true,
    },
    {
      path: '/submissions',
      name: 'submissions',
      component: () => import('@/views/FeatureView.vue'),
      props: {
        title: '제출내역',
        description: '최근 제출, 채점 결과, 실행 시간과 메모리 기록을 보여줄 예정입니다.',
        status: 'Planning',
      },
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/problem-publications',
      name: 'admin-problem-publications',
      component: () => import('@/views/AdminProblemPublicationsView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    {
      path: '/board',
      name: 'board',
      component: () => import('@/views/BoardView.vue'),
    },
    {
      path: '/board/write',
      name: 'board-write',
      component: () => import('@/views/BoardWriteView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/board/:id',
      name: 'board-detail',
      component: () => import('@/views/BoardDetailView.vue'),
      props: true,
    },
    {
      path: '/cs',
      name: 'cs-track',
      component: () => import('@/views/CsTrackView.vue'),
    },
    {
      path: '/courses',
      name: 'courses',
      component: () => import('@/views/CoursesView.vue'),
    },
    {
      path: '/leaderboard',
      name: 'leaderboard',
      component: () => import('@/views/LeaderboardView.vue'),
    },
    {
      path: '/badges',
      name: 'badges',
      component: () => import('@/views/BadgesView.vue'),
    },
    {
      path: '/character',
      name: 'character',
      component: () => import('@/views/CharacterView.vue'),
    },
    {
      path: '/ai-generator',
      name: 'ai-generator',
      component: () => import('@/views/AiGeneratorView.vue'),
    },
    {
      path: '/agent-monitor',
      name: 'agent-monitor',
      component: () => import('@/views/AgentMonitorView.vue'),
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue'),
    },
  ],
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth && !to.meta.requiresAdmin) return true

  const auth = useAuthStore()
  if (auth.isLoggedIn && !auth.user) {
    try {
      await auth.restoreUser()
    } catch {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
  }

  if (!auth.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.requiresAdmin && auth.user?.role !== 'ADMIN') {
    return { name: 'main' }
  }

  return true
})

export default router
