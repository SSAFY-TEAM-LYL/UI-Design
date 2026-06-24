<script setup>
import { computed, onMounted, ref } from 'vue'

const STORAGE_KEY = 'algoquest-ui-settings'

const defaultSettings = {
  theme: 'quest-purple',
  density: 'comfortable',
  reduceMotion: false,
  highContrast: false,
  soundEffects: true,
  compactMode: false,
  showNotifications: true,
  weeklyReport: true,
  editorFontSize: 14,
  editorTheme: 'dark-charcoal',
  codeLanguage: 'python',
  autosave: true,
}

const themeOptions = [
  {
    id: 'quest-purple',
    name: 'Quest Purple',
    description: '기본 보라색 퀘스트 UI',
    swatches: ['#7c3aed', '#4c1d95', '#ede9fe'],
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    description: '성장과 완료 상태를 강조',
    swatches: ['#16a34a', '#14532d', '#dcfce7'],
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    description: '문제 풀이 집중 모드',
    swatches: ['#2563eb', '#1e3a8a', '#dbeafe'],
  },
  {
    id: 'gold-rush',
    name: 'Gold Rush',
    description: '랭킹과 보상 화면에 어울림',
    swatches: ['#d97706', '#78350f', '#fef3c7'],
  },
  {
    id: 'dark-dungeon',
    name: 'Dark Dungeon',
    description: '야간 학습용 어두운 UI',
    swatches: ['#6d28d9', '#0f1020', '#312e81'],
  },
]

const densityOptions = [
  { id: 'comfortable', name: 'Comfort', description: '기본 간격' },
  { id: 'compact', name: 'Compact', description: '목록 중심' },
  { id: 'wide', name: 'Wide', description: '여백 넓게' },
]

const languageOptions = [
  { id: 'python', name: 'Python' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'java', name: 'Java' },
  { id: 'cpp', name: 'C++' },
]

const editorThemeOptions = [
  { id: 'dark-charcoal', name: 'Dark Charcoal' },
  { id: 'soft-light', name: 'Soft Light' },
  { id: 'high-contrast', name: 'High Contrast' },
]

const fontSizeOptions = [12, 14, 16, 18]

const settings = ref({ ...defaultSettings })
const saveStatus = ref('READY')

const activeTheme = computed(
  () => themeOptions.find((option) => option.id === settings.value.theme) || themeOptions[0],
)

const activeDensity = computed(
  () => densityOptions.find((option) => option.id === settings.value.density) || densityOptions[0],
)

const enabledSystemCount = computed(
  () =>
    [
      settings.value.reduceMotion,
      settings.value.highContrast,
      settings.value.soundEffects,
      settings.value.showNotifications,
      settings.value.weeklyReport,
      settings.value.autosave,
    ].filter(Boolean).length,
)

const applyRuntimeSettings = (nextSettings) => {
  const root = document.documentElement
  root.dataset.uiTheme = nextSettings.theme
  root.dataset.uiDensity = nextSettings.density
  root.classList.toggle('reduce-motion', nextSettings.reduceMotion)
  root.classList.toggle('high-contrast', nextSettings.highContrast)
}

const readStoredSettings = () => {
  const storedSettings = localStorage.getItem(STORAGE_KEY)
  if (!storedSettings) return { ...defaultSettings }

  try {
    const parsedSettings = JSON.parse(storedSettings)
    if (!parsedSettings || typeof parsedSettings !== 'object') {
      return { ...defaultSettings }
    }
    return { ...defaultSettings, ...parsedSettings }
  } catch {
    return { ...defaultSettings }
  }
}

const updateSetting = (key, value) => {
  const nextSettings = { ...settings.value, [key]: value }
  settings.value = nextSettings
  saveStatus.value = 'UNSAVED'
  applyRuntimeSettings(nextSettings)
}

const toggleSetting = (key) => {
  updateSetting(key, !settings.value[key])
}

const saveSettings = (status = 'SAVED') => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value))
    applyRuntimeSettings(settings.value)
    saveStatus.value = status
  } catch {
    saveStatus.value = 'ERROR'
  }
}

const resetSettings = () => {
  settings.value = { ...defaultSettings }
  saveSettings('DEFAULT')
}

onMounted(() => {
  const storedSettings = readStoredSettings()
  settings.value = storedSettings
  applyRuntimeSettings(storedSettings)
})
</script>

<template>
  <section class="settings-page">
    <header class="page-head settings-head">
      <div>
        <span class="eyebrow">■ SETTINGS TERMINAL</span>
        <h2>플레이 환경 설정</h2>
        <p class="muted">
          테마, 접근성, 알림, 에디터 기본값을 이 브라우저에 저장합니다.
        </p>
      </div>

      <div class="inline-actions">
        <span class="pill">LOCAL STORAGE</span>
        <span class="pill">{{ saveStatus }}</span>
        <button type="button" class="btn" @click="resetSettings">초기화</button>
        <button type="button" class="btn primary" @click="saveSettings()">저장</button>
      </div>
    </header>

    <section class="panel settings-hero-panel">
      <div>
        <span class="eyebrow">▶ ACTIVE PROFILE</span>
        <h3>{{ activeTheme.name }}</h3>
        <p>{{ activeTheme.description }}</p>
      </div>
      <div class="settings-hero-stat">
        <span>LAYOUT</span>
        <strong>{{ activeDensity.name }}</strong>
      </div>
      <div class="settings-hero-stat">
        <span>SYSTEM ON</span>
        <strong>{{ enabledSystemCount }}/6</strong>
      </div>
    </section>

    <div class="settings-layout">
      <section class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">■ THEME</span>
          <h3>테마 선택</h3>
        </div>

        <div class="theme-grid">
          <button
            v-for="option in themeOptions"
            :key="option.id"
            type="button"
            class="theme-option"
            :class="{ active: settings.theme === option.id }"
            @click="updateSetting('theme', option.id)"
          >
            <span class="theme-swatches" aria-hidden="true">
              <span
                v-for="swatch in option.swatches"
                :key="swatch"
                class="swatch"
                :style="{ backgroundColor: swatch }"
              />
            </span>
            <strong>{{ option.name }}</strong>
            <small>{{ option.description }}</small>
            <span class="theme-state">
              {{ settings.theme === option.id ? 'SELECTED' : 'CHOOSE' }}
            </span>
          </button>
        </div>
      </section>

      <aside class="panel settings-preview">
        <span class="eyebrow">■ LIVE PREVIEW</span>
        <div class="preview-window">
          <div class="preview-bar">
            <span />
            <span />
            <span />
          </div>
          <div class="preview-body">
            <strong>DAILY QUEST</strong>
            <p>문제 풀이 3개 완료</p>
            <div class="duo-progress"><span class="duo-progress-fill" style="width: 68%" /></div>
          </div>
        </div>
      </aside>
    </div>

    <div class="grid cols-2 settings-panels">
      <section class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">■ DISPLAY</span>
          <h3>화면 밀도</h3>
        </div>

        <div class="segmented">
          <button
            v-for="option in densityOptions"
            :key="option.id"
            type="button"
            :class="{ active: settings.density === option.id }"
            @click="updateSetting('density', option.id)"
          >
            <strong>{{ option.name }}</strong>
            <small>{{ option.description }}</small>
          </button>
        </div>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.compactMode }"
          :aria-pressed="settings.compactMode"
          @click="toggleSetting('compactMode')"
        >
          <span>
            <strong>컴팩트 모드</strong>
            <small>사이드바와 리스트의 보조 정보를 줄입니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>
      </section>

      <section class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">■ ACCESSIBILITY</span>
          <h3>접근성</h3>
        </div>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.reduceMotion }"
          :aria-pressed="settings.reduceMotion"
          @click="toggleSetting('reduceMotion')"
        >
          <span>
            <strong>애니메이션 줄이기</strong>
            <small>반복 애니메이션과 전환 효과를 최소화합니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.highContrast }"
          :aria-pressed="settings.highContrast"
          @click="toggleSetting('highContrast')"
        >
          <span>
            <strong>고대비 모드</strong>
            <small>텍스트와 주요 경계선 대비를 높입니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.soundEffects }"
          :aria-pressed="settings.soundEffects"
          @click="toggleSetting('soundEffects')"
        >
          <span>
            <strong>효과음 허용</strong>
            <small>레벨업과 제출 결과 사운드 후보 설정입니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>
      </section>

      <section class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">■ NOTIFICATION</span>
          <h3>알림</h3>
        </div>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.showNotifications }"
          :aria-pressed="settings.showNotifications"
          @click="toggleSetting('showNotifications')"
        >
          <span>
            <strong>학습 알림</strong>
            <small>연속 학습, 댓글, 문제 공개 알림을 표시합니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.weeklyReport }"
          :aria-pressed="settings.weeklyReport"
          @click="toggleSetting('weeklyReport')"
        >
          <span>
            <strong>주간 리포트</strong>
            <small>풀이 수, 정답률, XP 변화 요약을 받습니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>
      </section>

      <section class="panel settings-section">
        <div class="settings-section-title">
          <span class="eyebrow">■ EDITOR</span>
          <h3>코드 에디터 기본값</h3>
        </div>

        <div class="form-field">
          <label for="settings-language">기본 언어</label>
          <select
            id="settings-language"
            :value="settings.codeLanguage"
            @change="updateSetting('codeLanguage', $event.target.value)"
          >
            <option v-for="option in languageOptions" :key="option.id" :value="option.id">
              {{ option.name }}
            </option>
          </select>
        </div>

        <div class="form-field">
          <label for="settings-editor-theme">에디터 테마</label>
          <select
            id="settings-editor-theme"
            :value="settings.editorTheme"
            @change="updateSetting('editorTheme', $event.target.value)"
          >
            <option v-for="option in editorThemeOptions" :key="option.id" :value="option.id">
              {{ option.name }}
            </option>
          </select>
        </div>

        <div class="stepper">
          <span>FONT SIZE</span>
          <div>
            <button
              v-for="size in fontSizeOptions"
              :key="size"
              type="button"
              :class="{ active: settings.editorFontSize === size }"
              @click="updateSetting('editorFontSize', size)"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <button
          type="button"
          class="toggle-row"
          :class="{ 'is-on': settings.autosave }"
          :aria-pressed="settings.autosave"
          @click="toggleSetting('autosave')"
        >
          <span>
            <strong>풀이 자동 저장</strong>
            <small>문제 상세 화면 에디터에 연결할 UI 후보입니다.</small>
          </span>
          <span class="toggle-switch"><span /></span>
        </button>
      </section>
    </div>

    <section class="message success settings-message">
      <strong>TRACKED</strong>
      <span>이 화면은 Main API 없이 동작하는 UI-Design local setting 영역입니다.</span>
    </section>
  </section>
</template>
