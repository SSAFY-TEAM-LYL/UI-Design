<script setup>
import { computed, ref } from "vue";
import { leaderboardGroups } from "@/data/uiFeatureMocks";

const activeTab = ref("global");

const tabs = [
  { id: "global", label: "전체 랭킹", icon: "♕" },
  { id: "grade", label: "내 등급 랭킹", icon: "☆" },
  { id: "friends", label: "친구 랭킹", icon: "♙" },
];

const gradeTones = {
  챌린저: ["#f43f5e", "#ffe4ec", "#fecdd3"],
  그랜드마스터: ["#f97316", "#fff1e6", "#fed7aa"],
  마스터: ["#a855f7", "#f5edff", "#e9d5ff"],
  다이아: ["#06b6d4", "#ecfeff", "#a5f3fc"],
  플래티넘: ["#14b8a6", "#f0fdfa", "#99f6e4"],
  골드: ["#f59e0b", "#fffbeb", "#fde68a"],
  실버: ["#94a3b8", "#f8fafc", "#cbd5e1"],
  default: ["#7c3aed", "#f3efff", "#ddd6fe"],
};

const rankTones = {
  1: ["#facc15", "#fff7d1", "#f59e0b"],
  2: ["#a3a3a3", "#f4f4f5", "#b9b9c7"],
  3: ["#d97706", "#fff1e6", "#d38a36"],
  default: ["#7c3aed", "#f3efff", "#a78bfa"],
};

const rows = computed(
  () => leaderboardGroups[activeTab.value] || leaderboardGroups.global,
);
const currentTab = computed(
  () => tabs.find((tab) => tab.id === activeTab.value) || tabs[0],
);
const myGlobalRank = computed(
  () =>
    leaderboardGroups.global.find((row) => row.isMe) ||
    leaderboardGroups.global.at(-1),
);
const myActiveRank = computed(
  () => rows.value.find((row) => row.isMe) || myGlobalRank.value,
);
const podiumRows = computed(() => {
  const topRows = rows.value.slice(0, 3);
  const first = topRows.find((row) => row.rank === 1);
  const second = topRows.find((row) => row.rank === 2);
  const third = topRows.find((row) => row.rank === 3);
  return [second, first, third].filter(Boolean);
});

const formatXp = (xp = 0) => xp.toLocaleString("ko-KR");
const initialOf = (name) => name.slice(0, 1);

const changeLabel = (change) => {
  if (change === 0) return "-";
  return change > 0 ? `+${change}` : String(change);
};

const podiumClass = (rank) => {
  if (rank === 1) return "is-first";
  if (rank === 2) return "is-second";
  if (rank === 3) return "is-third";
  return "";
};

const medalLabel = (rank) => {
  if (rank === 1) return "♕";
  if (rank === 2) return "♙";
  if (rank === 3) return "♘";
  return rank;
};

const gradeStyle = (grade) => {
  const [color, background, border] = gradeTones[grade] || gradeTones.default;
  return {
    "--grade-color": color,
    "--grade-bg": background,
    "--grade-border": border,
  };
};

const rankStyle = (rank) => {
  const [color, background, border] = rankTones[rank] || rankTones.default;
  return {
    "--rank-color": color,
    "--rank-bg": background,
    "--rank-border": border,
  };
};
</script>

<template>
  <section class="ranking-page">
    <header class="ranking-hero">
      <div class="ranking-title-block">
        <span class="ranking-emblem" aria-hidden="true">♕</span>
        <div>
          <span class="ranking-season">2026.06 SEASON</span>
          <h2>랭킹</h2>
          <p>{{ currentTab.label }} · 2026년 6월 2주차</p>
        </div>
      </div>

      <dl class="ranking-summary" aria-label="내 랭킹 요약">
        <div>
          <dt>내 전체 순위</dt>
          <dd>#{{ myGlobalRank?.rank || 23 }}</dd>
        </div>
        <div>
          <dt>등급</dt>
          <dd>{{ myGlobalRank?.grade || "실버" }}</dd>
        </div>
        <div>
          <dt>XP</dt>
          <dd>{{ formatXp(myGlobalRank?.xp) }}</dd>
        </div>
      </dl>
    </header>

    <nav class="ranking-tabs" aria-label="랭킹 범위">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="ranking-tab"
        :class="{ active: activeTab === tab.id }"
        :aria-pressed="activeTab === tab.id"
        @click="activeTab = tab.id"
      >
        <span aria-hidden="true">{{ tab.icon }}</span>
        {{ tab.label }}
      </button>
    </nav>

    <section v-if="activeTab === 'grade'" class="ranking-context">
      <span class="context-badge">S</span>
      <div>
        <strong>실버 등급</strong>
        <p>Lv.9 - Lv.13 · 6,000 - 12,000 XP</p>
      </div>
      <strong class="context-rank"
        >등급 내 #{{ myActiveRank?.rank || 5 }}</strong
      >
    </section>

    <section v-else-if="activeTab === 'friends'" class="ranking-context">
      <span class="context-badge">F</span>
      <div>
        <strong>친구 {{ Math.max(rows.length - 1, 0) }}명</strong>
        <p>이번 주 함께 푼 문제와 연속 학습으로 경쟁 중</p>
      </div>
      <strong class="context-rank"
        >내 친구 순위 #{{ myActiveRank?.rank || 4 }}</strong
      >
    </section>

    <section class="ranking-podium" aria-label="상위 3명">
      <article
        v-for="user in podiumRows"
        :key="`podium-${activeTab}-${user.rank}`"
        class="podium-player"
        :class="podiumClass(user.rank)"
        :style="rankStyle(user.rank)"
      >
        <div class="podium-crown" aria-hidden="true">
          {{ user.rank === 1 ? "♕ 코딩의 신" : "" }}
        </div>
        <span class="podium-avatar">{{ initialOf(user.name) }}</span>
        <strong>{{ user.name }}</strong>
        <span>{{ formatXp(user.xp) }} XP</span>
        <div class="podium-base">#{{ user.rank }}</div>
      </article>
    </section>

    <section class="ranking-board" aria-label="랭킹 목록">
      <div class="ranking-board-scroll">
        <div class="ranking-table-head">
          <span>순위</span>
          <span>사용자</span>
          <span>등급</span>
          <span>XP</span>
          <span>연속</span>
          <span>풀이</span>
          <span>변동</span>
        </div>

        <article
          v-for="user in rows"
          :key="`${activeTab}-${user.rank}-${user.name}`"
          class="ranking-row"
          :class="{ 'is-me': user.isMe }"
        >
          <span class="ranking-place" :style="rankStyle(user.rank)">
            {{ medalLabel(user.rank) }}
          </span>
          <span class="ranking-user">
            <span class="ranking-avatar">{{ initialOf(user.name) }}</span>
            <strong>{{ user.name }}</strong>
          </span>
          <span class="ranking-grade" :style="gradeStyle(user.grade)">
            {{ user.grade }}
          </span>
          <strong class="ranking-xp">{{ formatXp(user.xp) }}</strong>
          <span class="ranking-streak">♨ {{ user.streak }}일</span>
          <span>{{ user.solved }}</span>
          <span
            class="ranking-change"
            :class="{ up: user.change > 0, down: user.change < 0 }"
          >
            {{ changeLabel(user.change) }}
          </span>
        </article>
      </div>
    </section>
  </section>
</template>
