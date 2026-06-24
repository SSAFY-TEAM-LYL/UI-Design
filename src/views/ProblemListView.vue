<script setup>
import { computed, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { fetchProblems } from "@/api/problems";
import { csTracks } from "@/data/uiFeatureMocks";
import {
  problemTypes,
  questLevels,
  questProblems,
  statusOptions,
} from "@/data/problemCatalog";

const PAGE_SIZE = 10;

const tabs = [
  { key: "level", label: "레벨별", sublabel: "BY LEVEL", icon: "♕" },
  { key: "type", label: "유형별", sublabel: "BY TYPE", icon: "▱" },
  { key: "cs", label: "CS 학습", sublabel: "CS PATH", icon: "▤" },
];

const toneMap = {
  green: [
    "color-mix(in oklch, var(--green) 82%, var(--primary) 18%)",
    "var(--primary-shadow)",
  ],
  blue: [
    "color-mix(in oklch, var(--blue) 78%, var(--primary) 22%)",
    "var(--primary-shadow)",
  ],
  purple: ["var(--primary)", "var(--primary-shadow)"],
  teal: [
    "color-mix(in oklch, var(--teal) 70%, var(--primary) 30%)",
    "var(--primary-shadow)",
  ],
  orange: [
    "color-mix(in oklch, var(--gold) 78%, var(--red) 22%)",
    "var(--primary-shadow)",
  ],
  pink: [
    "color-mix(in oklch, var(--red) 58%, var(--primary) 42%)",
    "var(--primary-shadow)",
  ],
  violet: ["var(--primary)", "var(--primary-shadow)"],
  emerald: [
    "color-mix(in oklch, var(--green) 76%, var(--primary) 24%)",
    "var(--primary-shadow)",
  ],
  gold: [
    "color-mix(in oklch, var(--gold) 84%, var(--primary) 16%)",
    "var(--primary-shadow)",
  ],
  red: [
    "color-mix(in oklch, var(--red) 82%, var(--primary) 18%)",
    "var(--primary-shadow)",
  ],
};

const activeTab = ref("level");
const selectedLevelId = ref("lv-1");
const selectedType = ref("Array");
const selectedCsId = ref(csTracks[0]?.id || "os");
const query = ref("");
const statusFilter = ref("all");

const serviceProblems = ref([]);
const loading = ref(true);
const errorMessage = ref("");
const currentPage = ref(1);
const hasNextPage = ref(false);
const pageCursors = ref([null]);

const selectedLevel = computed(
  () =>
    questLevels.find((level) => level.id === selectedLevelId.value) ||
    questLevels[0],
);
const selectedTypeInfo = computed(
  () =>
    problemTypes.find((type) => type.type === selectedType.value) ||
    problemTypes[0],
);
const selectedCsTrack = computed(
  () =>
    csTracks.find((track) => track.id === selectedCsId.value) || csTracks[0],
);

const totalSolved = computed(
  () => questProblems.filter((problem) => problem.status === "solved").length,
);
const totalXp = computed(() =>
  questProblems
    .filter((problem) => problem.status === "solved")
    .reduce((sum, problem) => sum + problem.xp, 0),
);
const totalProblems = computed(() => questProblems.length);
const unlockedLevels = computed(
  () => questLevels.filter((level) => level.unlocked).length,
);

const pageNumbers = computed(() => {
  const pageCount = currentPage.value + (hasNextPage.value ? 1 : 0);
  return Array.from({ length: pageCount }, (_, index) => index + 1);
});

const trackStyle = (tone, fallbackColor) => {
  const [color, shadow] = toneMap[tone] || [
    fallbackColor || "#7c3aed",
    "#4c1d95",
  ];
  return {
    "--track-color": color,
    "--track-shadow": shadow,
  };
};

const getProgress = (solved, total) => {
  if (!total) return 0;
  return Math.round((solved / total) * 100);
};

const countByStatus = (items, status) =>
  items.filter((item) => item.status === status).length;

const levelProgress = (level) => countByStatus(level.problems, "solved");

const csQuestRows = computed(() => {
  const track = selectedCsTrack.value;
  if (!track) return [];

  return track.quests.map((quest, index) => {
    const status =
      index < Math.floor(track.quests.length * (track.progress / 100))
        ? "solved"
        : index === 1
          ? "attempted"
          : "unsolved";
    return {
      id: `${track.id}-${index + 1}`,
      titleKo: quest,
      title: track.title,
      algoType: "CS",
      status,
      xp: 15 + index * 5,
      acceptance: Math.min(96, track.progress + 18 - index * 7),
      level: "CS",
      levelTone: "teal",
      serviceId: null,
    };
  });
});

const activeRows = computed(() => {
  if (activeTab.value === "type") {
    return questProblems.filter(
      (problem) => problem.algoType === selectedType.value,
    );
  }
  if (activeTab.value === "cs") return csQuestRows.value;
  return selectedLevel.value.problems.map((problem) => ({
    ...problem,
    level: selectedLevel.value.lv,
    levelTone: selectedLevel.value.tone,
  }));
});

const filteredRows = computed(() => {
  const keyword = query.value.trim().toLowerCase();

  return activeRows.value.filter((problem) => {
    const matchesKeyword = keyword
      ? `${problem.id} ${problem.titleKo} ${problem.title} ${problem.algoType}`
          .toLowerCase()
          .includes(keyword)
      : true;
    const matchesStatus =
      statusFilter.value === "all" || problem.status === statusFilter.value;
    return matchesKeyword && matchesStatus;
  });
});

const activeStats = computed(() => ({
  solved: countByStatus(activeRows.value, "solved"),
  attempted: countByStatus(activeRows.value, "attempted"),
  unsolved: countByStatus(activeRows.value, "unsolved"),
  total: activeRows.value.length,
}));

const activeHeader = computed(() => {
  if (activeTab.value === "type") {
    return {
      icon: "▱",
      title: selectedTypeInfo.value.type,
      subtitle: `${selectedTypeInfo.value.count} problems · ${selectedTypeInfo.value.solved} solved`,
      tone: "purple",
    };
  }

  if (activeTab.value === "cs") {
    return {
      icon: "CS",
      title: selectedCsTrack.value.title,
      subtitle: selectedCsTrack.value.description,
      tone: "teal",
      color: selectedCsTrack.value.color,
    };
  }

  return {
    icon: selectedLevel.value.icon,
    title: selectedLevel.value.titleKo,
    subtitle: selectedLevel.value.title,
    tone: selectedLevel.value.tone,
  };
});

const switchTab = (tab) => {
  activeTab.value = tab;
  query.value = "";
  statusFilter.value = "all";
};

const selectLevel = (level) => {
  if (!level.unlocked) return;
  selectedLevelId.value = level.id;
  query.value = "";
  statusFilter.value = "all";
};

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("ko-KR");
};

const formatTimeLimit = (value) => {
  if (!value) return "-";
  return `${value}ms`;
};

const getErrorMessage = (error) => {
  if (error.response?.status === 503)
    return "문제 저장소에 연결할 수 없습니다.";
  return error.response?.data?.message || "문제를 불러오지 못했습니다.";
};

const loadProblems = async (page = 1) => {
  const cursor = page === 1 ? null : pageCursors.value[page - 1];
  if (page > 1 && cursor === undefined) return;

  loading.value = true;
  errorMessage.value = "";
  try {
    const response = await fetchProblems({ cursor, size: PAGE_SIZE });
    serviceProblems.value = response.items || [];
    currentPage.value = page;
    hasNextPage.value = !!response.hasNext;
    if (response.hasNext) {
      const nextCursors = [...pageCursors.value];
      nextCursors[page] = response.nextCursor;
      pageCursors.value = nextCursors;
    }
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => loadProblems());
</script>

<template>
  <section
    class="quest-page"
    :style="trackStyle(activeHeader.tone, activeHeader.color)"
  >
    <header class="quest-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="quest-tab"
        :class="{ active: activeTab === tab.key }"
        @click="switchTab(tab.key)"
      >
        <b>{{ tab.icon }}</b>
        <span>{{ tab.label }}</span>
        <small>{{ tab.sublabel }}</small>
      </button>
      <div class="quest-xp">⚡ {{ totalXp }} XP EARNED</div>
    </header>

    <div class="quest-layout">
      <aside class="quest-side">
        <div class="quest-side-head">
          <span>{{
            activeTab === "level"
              ? "■ QUEST LEVELS"
              : activeTab === "type"
                ? "■ ALGO TYPES"
                : "■ CS STUDY"
          }}</span>
          {{
            activeTab === "level"
              ? `${unlockedLevels}/10 UNLOCKED`
              : activeTab === "type"
                ? `${problemTypes.length} TYPES`
                : `${csTracks.length} TRACKS`
          }}
        </div>

        <div v-if="activeTab === 'level'" class="quest-side-scroll">
          <button
            v-for="level in questLevels"
            :key="level.id"
            type="button"
            class="level-card"
            :class="{
              active: selectedLevelId === level.id,
              locked: !level.unlocked,
            }"
            :style="trackStyle(level.tone)"
            @click="selectLevel(level)"
          >
            <div class="level-card-title">
              <span>LV.{{ level.lv }}</span>
              <span v-if="level.cleared">★ CLEAR</span>
              <span v-else-if="!level.unlocked">LOCK</span>
            </div>
            <div class="level-card-body">
              <div class="level-card-main">
                <span class="quest-icon">{{ level.icon }}</span>
                <span class="quest-card-copy">
                  <strong>{{ level.titleKo }}</strong>
                  <small>{{ level.title }}</small>
                </span>
              </div>
              <div class="quest-mini-progress">
                <span
                  :style="{
                    width: `${getProgress(levelProgress(level), level.problems.length)}%`,
                  }"
                />
              </div>
              <span class="quest-progress-text"
                >{{ levelProgress(level) }}/{{
                  level.problems.length
                }}
                CLEARED</span
              >
            </div>
          </button>
        </div>

        <div v-else-if="activeTab === 'type'" class="quest-side-scroll">
          <button
            v-for="type in problemTypes"
            :key="type.type"
            type="button"
            class="type-card"
            :class="{ active: selectedType === type.type }"
            :style="trackStyle('purple')"
            @click="selectedType = type.type"
          >
            <div class="type-card-title">
              <span>{{ type.type }}</span>
              <span>{{ type.count }}</span>
            </div>
            <div class="type-card-body">
              <div class="type-card-main">
                <span class="quest-icon">#</span>
                <span class="quest-card-copy">
                  <strong>{{ type.type }}</strong>
                  <small>{{ type.solved }}/{{ type.count }} solved</small>
                </span>
              </div>
              <div class="quest-mini-progress">
                <span
                  :style="{ width: `${getProgress(type.solved, type.count)}%` }"
                />
              </div>
            </div>
          </button>
        </div>

        <div v-else class="quest-side-scroll">
          <button
            v-for="track in csTracks"
            :key="track.id"
            type="button"
            class="cs-card"
            :class="{ active: selectedCsId === track.id }"
            :style="trackStyle('teal', track.color)"
            @click="selectedCsId = track.id"
          >
            <div class="cs-card-title">
              <span>{{ track.title }}</span>
              <span>{{ track.progress }}%</span>
            </div>
            <div class="cs-card-body">
              <div class="cs-card-main">
                <span class="quest-icon">CS</span>
                <span class="quest-card-copy">
                  <strong>{{ track.reward }}</strong>
                  <small>{{ track.solved }}/{{ track.total }} lessons</small>
                </span>
              </div>
              <div class="quest-mini-progress">
                <span :style="{ width: `${track.progress}%` }" />
              </div>
            </div>
          </button>
        </div>

        <div class="quest-side-total">
          <span class="quest-progress-text">TOTAL PROGRESS</span>
          <div class="quest-mini-progress">
            <span
              :style="{ width: `${getProgress(totalSolved, totalProblems)}%` }"
            />
          </div>
          <strong class="quest-progress-text"
            >{{ totalSolved }} / {{ totalProblems }} SOLVED</strong
          >
        </div>
      </aside>

      <main class="quest-main">
        <section class="quest-main-head">
          <span class="quest-icon">{{ activeHeader.icon }}</span>
          <div class="quest-main-title">
            <span class="quest-chip">{{
              activeTab === "level"
                ? `LV.${selectedLevel.lv}`
                : activeTab.toUpperCase()
            }}</span>
            <h2>{{ activeHeader.title }}</h2>
            <p>{{ activeHeader.subtitle }}</p>
          </div>
          <div class="quest-stat-row">
            <div class="quest-stat">
              <strong>{{ activeStats.solved }}</strong>
              <span>SOLVED</span>
            </div>
            <div class="quest-stat">
              <strong>{{ activeStats.attempted }}</strong>
              <span>IN PROG</span>
            </div>
            <div class="quest-stat">
              <strong>{{ activeStats.unsolved }}</strong>
              <span>REMAINING</span>
            </div>
          </div>
        </section>

        <section class="quest-filter" aria-label="문제 필터">
          <input
            v-model="query"
            class="quest-search"
            type="search"
            placeholder="문제 검색..."
          />
          <button
            v-for="option in statusOptions"
            :key="option.key"
            type="button"
            class="quest-filter-btn"
            :class="{ active: statusFilter === option.key }"
            @click="statusFilter = option.key"
          >
            {{ option.label }}
          </button>
        </section>

        <div class="quest-table-head" aria-hidden="true">
          <span />
          <span>#</span>
          <span>TITLE</span>
          <span>ALGO</span>
          <span>LEVEL</span>
          <span>ACC%</span>
          <span>XP</span>
          <span />
        </div>

        <div class="quest-row-list">
          <div v-if="!filteredRows.length" class="quest-empty">
            검색 결과 없음
          </div>
          <template v-else>
            <component
              :is="
                row.serviceId && row.status !== 'locked' ? RouterLink : 'div'
              "
              v-for="row in filteredRows"
              :key="row.id"
              :to="
                row.serviceId
                  ? {
                      name: 'problem-detail',
                      params: { problemId: row.serviceId },
                    }
                  : undefined
              "
              class="quest-row"
              :class="row.status"
              :style="trackStyle(row.levelTone || activeHeader.tone)"
            >
              <span class="quest-status" :class="row.status">{{
                row.status === "solved"
                  ? "✓"
                  : row.status === "attempted"
                    ? "◷"
                    : row.status === "locked"
                      ? "×"
                      : ""
              }}</span>
              <span class="quest-num">#{{ row.id }}</span>
              <span class="quest-title">
                <strong>{{ row.titleKo }}</strong>
                <small>{{ row.title }}</small>
              </span>
              <span class="quest-chip">{{ row.algoType }}</span>
              <span class="quest-chip quest-level-chip">{{
                typeof row.level === "number" ? `LV.${row.level}` : row.level
              }}</span>
              <span class="quest-acc">{{ row.acceptance }}%</span>
              <span class="quest-xp-badge">⚡ +{{ row.xp }}</span>
              <span class="quest-play">{{
                row.status === "locked" ? "" : "▶"
              }}</span>
            </component>
          </template>
        </div>

        <footer class="quest-bottom">
          <span>{{ filteredRows.length }}개 문제</span>
          <span>✓ 완료 · ◷ 시도 · 빈칸 미도전 · × 잠금</span>
        </footer>

        <section class="service-panel" aria-label="Service-Front 공개 문제">
          <div class="service-panel-head">
            <div>
              <span class="eyebrow">SERVICE-FRONT CONTRACT</span>
              <h3>실제 공개 문제 API 목록</h3>
            </div>
            <div class="pagination">
              <button
                type="button"
                class="btn"
                :disabled="currentPage === 1"
                @click="loadProblems(currentPage - 1)"
              >
                이전
              </button>
              <button
                v-for="page in pageNumbers"
                :key="page"
                type="button"
                class="btn"
                :class="{ primary: currentPage === page }"
                @click="loadProblems(page)"
              >
                {{ page }}
              </button>
              <button
                type="button"
                class="btn"
                :disabled="!hasNextPage"
                @click="loadProblems(currentPage + 1)"
              >
                다음
              </button>
            </div>
          </div>

          <div v-if="loading" class="message">
            Service 공개 문제를 불러오는 중입니다.
          </div>
          <div v-else-if="errorMessage" class="message error">
            {{ errorMessage }}
            <button
              type="button"
              class="btn"
              @click="loadProblems(currentPage)"
            >
              다시 시도
            </button>
          </div>
          <div v-else-if="serviceProblems.length" class="service-list">
            <RouterLink
              v-for="problem in serviceProblems"
              :key="problem.id"
              :to="{
                name: 'problem-detail',
                params: { problemId: problem.id },
              }"
              class="service-row"
            >
              <span>#{{ problem.id }}</span>
              <strong>{{ problem.title }}</strong>
              <span>{{ formatTimeLimit(problem.timeLimitMs) }}</span>
              <span>{{ formatDate(problem.createdAt) }}</span>
            </RouterLink>
          </div>
          <div v-else class="message">공개된 문제가 없습니다.</div>
        </section>
      </main>
    </div>
  </section>
</template>
