<script setup>
import { computed, onMounted, ref } from "vue";
import characterImage from "@/assets/character-base.png";
import {
  activityWeeks,
  characterProfile,
  characterStats,
} from "@/data/uiFeatureMocks";
import {
  achievements,
  characterTabs,
  equipmentSlots,
  languageConfigs,
  languageIds,
  recentClears,
  skillCards,
  titles,
  weeklyQuests,
} from "@/data/characterCatalog";

const EQUIPMENT_STORAGE_KEY = "algoquest-equipped-items";
const LANGUAGE_STORAGE_KEY = "algoquest-character-language";

const activeTab = ref("stats");
const selectedLanguage = ref("python");
const isLanguageModalOpen = ref(false);
const equippedIds = ref(
  equipmentSlots.filter((item) => item.equipped).map((item) => item.id),
);

const rarityMeta = {
  common: {
    label: "COMMON",
    color: "#64748b",
    border: "#cbd5e1",
    bg: "#f8fafc",
  },
  rare: { label: "RARE", color: "#3b82f6", border: "#93c5fd", bg: "#eff6ff" },
  epic: { label: "EPIC", color: "#9333ea", border: "#d8b4fe", bg: "#faf5ff" },
  legendary: {
    label: "LEGEND",
    color: "#f59e0b",
    border: "#fcd34d",
    bg: "#fffbeb",
  },
};

const difficultyMeta = {
  Easy: { color: "#22c55e", bg: "#dcfce7", border: "#86efac" },
  Medium: { color: "#f59e0b", bg: "#fef3c7", border: "#fcd34d" },
  Hard: { color: "#ef4444", bg: "#fee2e2", border: "#fca5a5" },
};

const currentLanguage = computed(
  () => languageConfigs[selectedLanguage.value] || languageConfigs.python,
);
const xpProgress = computed(() =>
  Math.round((characterProfile.xp / characterProfile.nextXp) * 100),
);
const equippedCount = computed(() => equippedIds.value.length);
const unlockedSkillCount = computed(
  () => skillCards.filter((skill) => skill.unlocked).length,
);

const languageStyle = computed(() => ({
  "--character-lang": currentLanguage.value.color,
  "--character-lang-shadow": currentLanguage.value.shadow,
  "--character-lang-border": currentLanguage.value.border,
  "--character-lang-bg": currentLanguage.value.bg,
}));

const formatNumber = (value) => value.toLocaleString("ko-KR");

const selectLanguage = (languageId) => {
  selectedLanguage.value = languageId;
  localStorage.setItem(LANGUAGE_STORAGE_KEY, languageId);
};

const selectLanguageAndClose = (languageId) => {
  selectLanguage(languageId);
  isLanguageModalOpen.value = false;
};

const toggleEquipment = (itemId) => {
  if (equippedIds.value.includes(itemId)) {
    equippedIds.value = equippedIds.value.filter((id) => id !== itemId);
  } else {
    equippedIds.value = [...equippedIds.value, itemId];
  }
  localStorage.setItem(
    EQUIPMENT_STORAGE_KEY,
    JSON.stringify(equippedIds.value),
  );
};

const questProgress = (quest) =>
  Math.min(100, Math.round((quest.current / quest.total) * 100));

const activityLevel = (count) => {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  return 3;
};

onMounted(() => {
  const storedEquipment = localStorage.getItem(EQUIPMENT_STORAGE_KEY);
  const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (storedLanguage && languageConfigs[storedLanguage]) {
    selectedLanguage.value = storedLanguage;
  }

  if (!storedEquipment) return;

  try {
    const parsed = JSON.parse(storedEquipment);
    if (Array.isArray(parsed)) equippedIds.value = parsed;
  } catch {
    localStorage.removeItem(EQUIPMENT_STORAGE_KEY);
  }
});
</script>

<template>
  <section class="character-page" :style="languageStyle">
    <section class="character-sheet">
      <div class="character-sheet-bar">◁/› ■ CHARACTER SHEET</div>

      <div class="character-sheet-body">
        <aside class="character-avatar-panel">
          <div class="character-avatar-frame">
            <img
              :src="characterImage"
              :alt="`${characterProfile.name} 캐릭터`"
            />
            <span>LV.{{ characterProfile.level }}</span>
          </div>

          <button
            type="button"
            class="language-badge"
            @click="isLanguageModalOpen = true"
          >
            <strong>{{ currentLanguage.label }}</strong>
            <span>{{ currentLanguage.labelKo }}</span>
            <small>클릭하여 변경</small>
          </button>

          <div class="character-title-chip">★ 알고리즘 학도</div>
        </aside>

        <main class="character-main-info">
          <div class="character-name-row">
            <h2>{{ characterProfile.name }}</h2>
            <span>@yoo_dev</span>
          </div>
          <p class="character-desc">{{ currentLanguage.desc }}</p>

          <div class="character-xp">
            <span>
              <small>EXPERIENCE</small>
              <strong
                >{{ formatNumber(characterProfile.xp) }} /
                {{ formatNumber(characterProfile.nextXp) }} XP</strong
              >
            </span>
            <div class="character-progress" aria-hidden="true">
              <i :style="{ width: `${xpProgress}%` }" />
              <b>{{ xpProgress }}%</b>
            </div>
            <p>
              다음 레벨까지
              {{ formatNumber(characterProfile.nextXp - characterProfile.xp) }}
              XP 남음
            </p>
          </div>

          <section class="character-achievements" aria-label="캐릭터 요약">
            <article
              v-for="item in achievements"
              :key="item.label"
              :style="{ '--achievement-color': item.color }"
            >
              <strong
                >{{ item.value }}<small>{{ item.unit }}</small></strong
              >
              <span>{{ item.label }}</span>
            </article>
          </section>
        </main>

        <aside class="character-side">
          <section class="character-side-box">
            <h3>■ TITLES</h3>
            <button
              v-for="title in titles"
              :key="title.label"
              type="button"
              :class="title.state"
              :disabled="title.state === 'locked'"
            >
              <span>{{
                title.state === "active"
                  ? "▶"
                  : title.state === "done"
                    ? "✓"
                    : "▢"
              }}</span>
              {{ title.label }}
            </button>
          </section>

          <section class="character-side-box">
            <h3>■ LANGUAGES</h3>
            <button
              v-for="languageId in languageIds"
              :key="languageId"
              type="button"
              class="side-language"
              :class="{ active: selectedLanguage === languageId }"
              :style="{
                '--side-lang': languageConfigs[languageId].color,
                '--side-lang-bg': languageConfigs[languageId].bg,
              }"
              @click="selectLanguage(languageId)"
            >
              {{ languageConfigs[languageId].label }}
              <span v-if="selectedLanguage === languageId">●</span>
            </button>
          </section>
        </aside>
      </div>
    </section>

    <nav class="character-tabs" aria-label="캐릭터 정보">
      <button
        v-for="tab in characterTabs"
        :key="tab.id"
        type="button"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <strong>{{ tab.label }}</strong>
        <span>{{ tab.sublabel }}</span>
      </button>
    </nav>

    <section
      v-if="activeTab === 'stats'"
      class="character-tab-panel stats-panel"
    >
      <div class="character-section">
        <h3>■ BASE STATS</h3>
        <div class="stat-list">
          <article
            v-for="stat in characterStats"
            :key="stat.key"
            class="char-stat"
          >
            <header>
              <span>{{ stat.label }}</span>
              <strong :style="{ color: stat.color }">{{ stat.value }}</strong>
            </header>
            <div class="character-progress slim" aria-hidden="true">
              <i
                :style="{
                  width: `${stat.value}%`,
                  '--character-lang': stat.color,
                }"
              />
            </div>
          </article>
        </div>
      </div>

      <div class="character-stack">
        <section class="character-section lang-bonus">
          <h3>■ LANG BONUS - {{ currentLanguage.label }}</h3>
          <article v-for="bonus in currentLanguage.bonus" :key="bonus.label">
            <span>{{ bonus.label }}</span>
            <strong>{{ bonus.value }}</strong>
          </article>
        </section>

        <section class="character-section weekly-quest">
          <h3>■ WEEKLY QUEST</h3>
          <article v-for="quest in weeklyQuests" :key="quest.label">
            <span>
              <strong>{{ quest.label }}</strong>
              <small>{{ quest.current }}/{{ quest.total }}</small>
            </span>
            <div class="character-progress slim" aria-hidden="true">
              <i :style="{ width: `${questProgress(quest)}%` }" />
            </div>
          </article>
        </section>
      </div>
    </section>

    <section v-else-if="activeTab === 'equipment'" class="character-tab-panel">
      <div class="character-section full">
        <h3>■ EQUIPMENT SLOTS - {{ equippedCount }}/6 EQUIPPED</h3>
        <div class="equipment-grid">
          <article
            v-for="item in equipmentSlots"
            :key="item.id"
            class="char-equipment"
            :class="{
              equipped: equippedIds.includes(item.id),
              empty: item.id === 'template',
            }"
            :style="{
              '--equipment-color': rarityMeta[item.rarity].color,
              '--equipment-border': rarityMeta[item.rarity].border,
              '--equipment-bg': rarityMeta[item.rarity].bg,
            }"
          >
            <header>
              <span>{{ item.slot }}</span>
              <small>{{ rarityMeta[item.rarity].label }}</small>
            </header>
            <div>
              <span class="equipment-icon">{{ item.icon }}</span>
              <div>
                <h4>{{ item.name }}</h4>
                <p>{{ item.desc }}</p>
                <button type="button" @click="toggleEquipment(item.id)">
                  {{ equippedIds.includes(item.id) ? "◎ 착용중" : "장착" }}
                </button>
              </div>
            </div>
          </article>
        </div>
        <div class="set-effect">
          <strong
            >☆ SET EFFECT - {{ currentLanguage.label }} 개발 환경 (3/4)</strong
          >
          <p>✓ INT +15, 알고리즘 문제 XP +10%</p>
          <p>□ 코드 템플릿 장착 시: 풀이 속도 +20%</p>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'skills'" class="character-tab-panel">
      <div class="character-section full">
        <h3>
          ■ {{ currentLanguage.label }} SKILLS - {{ unlockedSkillCount }}/6
          UNLOCKED
        </h3>
        <div class="skill-grid">
          <article
            v-for="skill in skillCards"
            :key="skill.id"
            class="char-skill"
            :class="{ active: skill.active, locked: !skill.unlocked }"
            :style="{ '--skill-color': skill.color }"
          >
            <span class="skill-icon">{{
              skill.unlocked ? skill.icon : "▢"
            }}</span>
            <div>
              <h4>
                {{ skill.name }}
                <small v-if="skill.active">ON</small>
                <small v-else-if="!skill.unlocked">LOCKED</small>
              </h4>
              <p>{{ skill.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section v-else class="character-tab-panel history-panel">
      <div class="character-section full">
        <h3>■ ACTIVITY LOG - 최근 4주</h3>
        <div class="activity-grid">
          <span
            v-for="day in ['일', '월', '화', '수', '목', '금', '토']"
            :key="day"
            >{{ day }}</span
          >
          <template v-for="week in activityWeeks" :key="week.label">
            <b
              v-for="(day, index) in week.days"
              :key="`${week.label}-${index}`"
              :data-level="activityLevel(day)"
              >{{ day || "" }}</b
            >
            <em>{{ week.label }}</em>
          </template>
        </div>
      </div>

      <div class="character-section full">
        <h3>■ RECENT CLEARS</h3>
        <article
          v-for="clear in recentClears"
          :key="clear.title"
          class="clear-row"
        >
          <span>✓</span>
          <div>
            <h4>{{ clear.title }}</h4>
            <p>{{ clear.algoType }} · {{ clear.time }} 소요</p>
          </div>
          <strong class="clear-lang">{{ currentLanguage.label }}</strong>
          <strong
            class="clear-difficulty"
            :style="{
              '--difficulty-color': difficultyMeta[clear.difficulty].color,
              '--difficulty-bg': difficultyMeta[clear.difficulty].bg,
              '--difficulty-border': difficultyMeta[clear.difficulty].border,
            }"
            >{{ clear.difficulty.toUpperCase() }}</strong
          >
          <strong class="clear-xp">ϟ +{{ clear.xp }}</strong>
          <time>{{ clear.date }}</time>
        </article>
      </div>
    </section>

    <div
      v-if="isLanguageModalOpen"
      class="language-modal-backdrop"
      @click="isLanguageModalOpen = false"
    >
      <section
        class="language-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-modal-title"
        @click.stop
      >
        <header>
          <h3 id="language-modal-title">■ LANGUAGE SELECT</h3>
          <button
            type="button"
            aria-label="언어 선택 닫기"
            @click="isLanguageModalOpen = false"
          >
            ×
          </button>
        </header>
        <p>
          사용할 주력 언어를 선택하세요. 언어에 따라 보너스 스탯이 달라집니다.
        </p>
        <div class="language-select-grid">
          <button
            v-for="languageId in languageIds"
            :key="languageId"
            type="button"
            :class="{ active: selectedLanguage === languageId }"
            :style="{
              '--modal-lang': languageConfigs[languageId].color,
              '--modal-shadow': languageConfigs[languageId].shadow,
              '--modal-bg': languageConfigs[languageId].bg,
            }"
            @click="selectLanguageAndClose(languageId)"
          >
            <span>{{ languageConfigs[languageId].symbol }}</span>
            <strong>{{ languageConfigs[languageId].label }}</strong>
            <small>{{ languageConfigs[languageId].labelKo }}</small>
            <em v-if="selectedLanguage === languageId">현재 선택</em>
          </button>
        </div>
      </section>
    </div>
  </section>
</template>
