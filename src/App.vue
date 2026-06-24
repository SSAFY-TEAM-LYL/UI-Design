<script setup>
import { computed, onMounted, ref } from "vue";
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router";
import AqLogo from "@/components/AqLogo.vue";
import { useAuthStore } from "@/stores/auth";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const UI_SETTINGS_STORAGE_KEY = "algoquest-ui-settings";
const DEFAULT_UI_SETTINGS = {
  theme: "quest-purple",
  density: "comfortable",
  reduceMotion: false,
  highContrast: false,
};

const authRouteNames = ["login", "signup", "account-restore", "oauth-callback"];
const isNotificationOpen = ref(false);
const isProfileOpen = ref(false);

const notifications = ref([
  {
    id: "ai-publication",
    title: "새 AI 문제 공개",
    body: "Island Path Finder가 공개 대기열에 추가되었습니다.",
  },
  {
    id: "badge-progress",
    title: "뱃지 진행률",
    body: "센추리온 뱃지까지 14문제 남았습니다.",
  },
  {
    id: "streak",
    title: "연속 학습",
    body: "오늘 문제 1개를 풀면 13일 streak입니다.",
  },
]);

const navigationGroups = [
  {
    label: "MAIN MENU",
    items: [
      { to: "/dashboard", label: "대시보드", icon: "▦" },
      { to: "/problems", label: "문제풀기", icon: "</>" },
      { to: "/submissions", label: "제출내역", icon: "▤" },
      { to: "/board", label: "게시판", icon: "□" },
      { to: "/leaderboard", label: "랭킹", icon: "♕" },
      { to: "/badges", label: "뱃지", icon: "◇" },
      { to: "/character", label: "내 캐릭터", icon: "⚔" },
    ],
  },
  {
    label: "AI SYSTEM",
    items: [
      { to: "/admin/problem-publications", label: "문제 공개 관리", icon: "▣" },
      { to: "/ai-generator", label: "AI 생성기", icon: "AI" },
      { to: "/agent-monitor", label: "에이전트 모니터", icon: "AG" },
    ],
  },
];

const pageTitles = {
  main: "대시보드",
  problems: "문제풀기",
  submissions: "제출내역",
  "problem-detail": "문제 상세",
  board: "커뮤니티",
  "board-detail": "게시글 상세",
  "board-write": "게시글 작성",
  "cs-track": "CS 트랙",
  courses: "코스",
  leaderboard: "랭킹",
  badges: "뱃지",
  character: "내 캐릭터",
  "ai-generator": "AI 생성기",
  "agent-monitor": "Agent Monitor",
  "admin-problem-publications": "관리자 문제 공개 관리",
  mypage: "마이페이지",
  settings: "설정",
};

const isAuthLayout = computed(() => authRouteNames.includes(route.name));
const pageTitle = computed(
  () => pageTitles[route.name] || route.meta?.title || "UI-Design",
);
const playerName = computed(() => auth.user?.nickname || "유개발");
const playerTier = computed(() =>
  auth.user?.role === "ADMIN" ? "관리자" : "실버",
);
const notificationCount = computed(() => notifications.value.length);

const logout = () => {
  auth.logout();
  isProfileOpen.value = false;
  router.push("/login");
};

const removeNotification = (notificationId) => {
  notifications.value = notifications.value.filter(
    (item) => item.id !== notificationId,
  );
};

const clearNotifications = () => {
  notifications.value = [];
};

const applyStoredUiSettings = () => {
  const storedSettings = localStorage.getItem(UI_SETTINGS_STORAGE_KEY);
  let nextSettings = DEFAULT_UI_SETTINGS;

  try {
    const parsedSettings = storedSettings ? JSON.parse(storedSettings) : null;
    nextSettings =
      parsedSettings && typeof parsedSettings === "object"
        ? { ...DEFAULT_UI_SETTINGS, ...parsedSettings }
        : DEFAULT_UI_SETTINGS;
  } catch {
    nextSettings = DEFAULT_UI_SETTINGS;
  }

  const root = document.documentElement;
  root.dataset.uiTheme = nextSettings.theme;
  root.dataset.uiDensity = nextSettings.density;
  root.classList.toggle("reduce-motion", nextSettings.reduceMotion);
  root.classList.toggle("high-contrast", nextSettings.highContrast);
};

onMounted(applyStoredUiSettings);
</script>

<template>
  <RouterView v-if="isAuthLayout" />

  <div v-else class="app-shell">
    <aside class="sidebar">
      <RouterLink to="/dashboard" class="brand" aria-label="대시보드">
        <span class="brand-mark" aria-hidden="true">
          <AqLogo class="brand-logo" />
        </span>
        <span>
          알고퀘스트
          <small>▶ QUEST MODE</small>
        </span>
      </RouterLink>

      <section class="status-panel" aria-label="서비스 연동 상태">
        <span class="eyebrow">■ PLAYER STATUS</span>
        <div class="stat-row">
          <span>STREAK</span>
          <strong class="streak-value">♨ 12 DAYS</strong>
        </div>
        <div class="stat-row">
          <span>LIVES</span>
          <strong class="life-hearts">♥♥♥♥♡</strong>
        </div>
        <div class="stat-row">
          <span>TODAY XP</span>
          <strong>280/500</strong>
        </div>
        <div class="progress" aria-hidden="true">
          <span style="width: 72%" />
        </div>
        <div class="side-xp-badge">⚡ 8,420 XP</div>
      </section>

      <nav
        v-for="group in navigationGroups"
        :key="group.label"
        aria-label="주요 메뉴"
      >
        <div class="nav-section-title">{{ group.label }}</div>
        <div class="nav-list">
          <RouterLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            class="nav-link"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            <span>{{ item.label }}</span>
          </RouterLink>
        </div>
      </nav>

      <section class="side-profile">
        <RouterLink to="/settings" class="side-settings-link">
          <span class="nav-icon">⚙</span>
          <span>SETTINGS</span>
        </RouterLink>
        <div class="side-player-card">
          <span class="side-player-avatar">유</span>
          <div>
            <strong>{{ playerName }}</strong>
            <p>
              <span>LV.12</span>
              {{ playerTier }}
            </p>
          </div>
        </div>
      </section>
    </aside>

    <main class="app-main">
      <header class="topbar">
        <h1>{{ pageTitle }}</h1>
        <div class="top-actions">
          <label class="top-search">
            <span aria-hidden="true">⌕</span>
            <input class="search" type="search" placeholder="문제 검색..." />
            <kbd>⌘K</kbd>
          </label>
          <div class="top-menu">
            <button
              type="button"
              class="top-icon-btn"
              aria-label="알림"
              @click="isNotificationOpen = !isNotificationOpen"
            >
              !
              <span
                v-if="notificationCount"
                class="notification-dot"
                aria-hidden="true"
              />
            </button>
            <div
              v-if="isNotificationOpen"
              class="dropdown-panel notification-panel"
            >
              <div class="dropdown-head">
                <span class="eyebrow">NOTIFICATION</span>
                <button
                  v-if="notificationCount"
                  type="button"
                  class="dropdown-clear-btn"
                  @click="clearNotifications"
                >
                  전체 삭제
                </button>
              </div>
              <article
                v-for="item in notifications"
                :key="item.id"
                class="notification-item"
              >
                <div>
                  <strong>{{ item.title }}</strong>
                  <p>{{ item.body }}</p>
                </div>
                <button
                  type="button"
                  class="notification-remove-btn"
                  :aria-label="`${item.title} 알림 삭제`"
                  @click="removeNotification(item.id)"
                >
                  ×
                </button>
              </article>
              <p v-if="!notificationCount" class="notification-empty">
                정리할 알림이 없습니다.
              </p>
            </div>
          </div>
          <div class="top-menu">
            <button
              type="button"
              class="top-icon-btn top-profile-btn"
              aria-label="프로필"
              @click="isProfileOpen = !isProfileOpen"
            >
              <span class="top-avatar">유</span>
              <span>{{ playerName }}</span>
              <span aria-hidden="true">⌄</span>
            </button>
            <div v-if="isProfileOpen" class="dropdown-panel profile-panel">
              <span class="eyebrow">PROFILE</span>
              <strong>{{ auth.user?.nickname || "Guest Player" }}</strong>
              <p class="muted">
                {{ auth.user?.role || "로그인이 필요합니다" }}
              </p>
              <RouterLink
                v-if="auth.isLoggedIn"
                to="/mypage"
                class="btn"
                @click="isProfileOpen = false"
                >내 정보</RouterLink
              >
              <RouterLink
                v-else
                to="/login"
                class="btn primary"
                @click="isProfileOpen = false"
                >로그인</RouterLink
              >
              <button
                v-if="auth.isLoggedIn"
                type="button"
                class="btn danger"
                @click="logout"
              >
                로그아웃
              </button>
            </div>
          </div>
        </div>
      </header>

      <div class="content">
        <RouterView />
      </div>
    </main>
  </div>
</template>
