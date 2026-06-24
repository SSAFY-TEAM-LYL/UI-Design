<script setup>
import { computed, ref } from "vue";
import {
  badgeCatalog,
  badgeCategories,
  badgeRarities,
  categoryMeta,
  rarityMeta,
} from "@/data/badgeCatalog";

const MAX_EQUIPPED = 3;

const selectedCategory = ref("전체");
const selectedRarity = ref("전체");
const showOnlyEarned = ref(false);
const equippedIds = ref(["streak-30", "dp-master", "top-100"]);

const rarityOptions = ["전체", ...badgeRarities];

const earnedCount = computed(
  () => badgeCatalog.filter((badge) => badge.earned).length,
);
const inProgressCount = computed(
  () => badgeCatalog.filter((badge) => !badge.earned && badge.progress).length,
);
const lockedCount = computed(
  () => badgeCatalog.filter((badge) => !badge.earned && !badge.progress).length,
);
const legendaryEarned = computed(
  () =>
    badgeCatalog.filter((badge) => badge.rarity === "legendary" && badge.earned)
      .length,
);
const completion = computed(() =>
  Math.round((earnedCount.value / badgeCatalog.length) * 100),
);

const equippedBadges = computed(() =>
  Array.from({ length: MAX_EQUIPPED }, (_, index) =>
    badgeCatalog.find((badge) => badge.id === equippedIds.value[index]),
  ),
);

const statCards = computed(() => [
  {
    label: "EARNED",
    value: earnedCount.value,
    total: badgeCatalog.length,
    tone: "earned",
  },
  {
    label: "IN PROG",
    value: inProgressCount.value,
    total: badgeCatalog.length,
    tone: "progress",
  },
  {
    label: "LOCKED",
    value: lockedCount.value,
    total: badgeCatalog.length,
    tone: "locked",
  },
  {
    label: "LEGENDARY",
    value: legendaryEarned.value,
    total: badgeCatalog.filter((badge) => badge.rarity === "legendary").length,
    tone: "legendary",
  },
]);

const filteredBadges = computed(() =>
  [...badgeCatalog]
    .filter(
      (badge) =>
        selectedCategory.value === "전체" ||
        badge.category === selectedCategory.value,
    )
    .filter(
      (badge) =>
        selectedRarity.value === "전체" ||
        badge.rarity === selectedRarity.value,
    )
    .filter((badge) => !showOnlyEarned.value || badge.earned)
    .sort((a, b) => {
      const stateOrder = (badge) => {
        if (badge.earned) return 0;
        if (badge.progress) return 1;
        return 2;
      };
      if (stateOrder(a) !== stateOrder(b)) return stateOrder(a) - stateOrder(b);
      return badgeRarities.indexOf(a.rarity) - badgeRarities.indexOf(b.rarity);
    }),
);

const formatNumber = (value) => value.toLocaleString("ko-KR");

const progressPercent = (badge) => {
  if (badge.earned) return 100;
  if (!badge.progress) return 0;
  return Math.round((badge.progress.current / badge.progress.total) * 100);
};

const progressText = (badge) => {
  if (badge.earned) return `${badge.earnedAt} 획득`;
  if (!badge.progress) return badge.condition;
  return `${formatNumber(badge.progress.current)} / ${formatNumber(
    badge.progress.total,
  )}`;
};

const isEquipped = (badgeId) => equippedIds.value.includes(badgeId);
const canEquip = (badgeId) =>
  isEquipped(badgeId) || equippedIds.value.length < MAX_EQUIPPED;

const toggleEquip = (badgeId) => {
  if (isEquipped(badgeId)) {
    equippedIds.value = equippedIds.value.filter((id) => id !== badgeId);
    return;
  }

  if (equippedIds.value.length >= MAX_EQUIPPED) return;
  equippedIds.value = [...equippedIds.value, badgeId];
};

const categoryHasNew = (category) =>
  category !== "전체" &&
  badgeCatalog.some((badge) => badge.category === category && badge.new);

const stars = (rarity) => {
  const activeCount = rarityMeta[rarity].stars;
  return Array.from({ length: 4 }, (_, index) => index < activeCount);
};

const rarityStyle = (rarity) => {
  const meta = rarityMeta[rarity];
  return {
    "--badge-color": meta.color,
    "--badge-shadow": meta.shadow,
    "--badge-border": meta.border,
    "--badge-bg": meta.bg,
  };
};
</script>

<template>
  <section class="badges-page">
    <header class="badges-hero">
      <div class="badges-hero-bar">
        <span>★ BADGE COLLECTION</span>
        <strong>{{ earnedCount }}/{{ badgeCatalog.length }} 획득</strong>
      </div>
      <div class="badges-hero-body">
        <span class="badges-hero-icon" aria-hidden="true">◇</span>
        <div class="badges-hero-copy">
          <h2>뱃지 컬렉션</h2>
          <p>미션을 달성하고 나만의 컬렉션을 완성하세요</p>
        </div>
        <div class="badges-completion">
          <span>
            <small>COMPLETION</small>
            <strong>{{ completion }}%</strong>
          </span>
          <div class="badges-progress" aria-hidden="true">
            <span :style="{ width: `${completion}%` }" />
          </div>
        </div>
      </div>
    </header>

    <section class="badge-slots" aria-label="대표 뱃지 슬롯">
      <div class="badge-section-title">
        ■ 대표 뱃지 슬롯 - 프로필에 표시됩니다
      </div>
      <div class="badge-slot-body">
        <article
          v-for="(badge, index) in equippedBadges"
          :key="`slot-${index}`"
          class="badge-slot"
          :class="{ empty: !badge }"
          :style="badge ? rarityStyle(badge.rarity) : undefined"
        >
          <button
            v-if="badge"
            type="button"
            class="badge-slot-remove"
            :aria-label="`${badge.name} 장착 해제`"
            @click="toggleEquip(badge.id)"
          >
            ×
          </button>
          <span class="badge-slot-icon">{{ badge?.icon || "+" }}</span>
          <small>SLOT {{ index + 1 }}</small>
          <strong>{{ badge?.name || "비어 있음" }}</strong>
        </article>
        <p class="badge-slot-help">
          뱃지 카드에 마우스를 올리면<br />
          + 버튼으로 장착할 수 있어요
        </p>
      </div>
    </section>

    <section class="badge-stats" aria-label="뱃지 통계">
      <article
        v-for="card in statCards"
        :key="card.label"
        class="badge-stat"
        :class="`is-${card.tone}`"
      >
        <span>{{ card.label }}</span>
        <strong>{{ card.value }}</strong>
        <small>/ {{ card.total }}</small>
      </article>
    </section>

    <section class="badge-filters" aria-label="뱃지 필터">
      <div class="badge-filter-row">
        <button
          v-for="category in badgeCategories"
          :key="category"
          type="button"
          class="badge-filter"
          :class="{ active: selectedCategory === category }"
          @click="selectedCategory = category"
        >
          <span>{{ categoryMeta[category].icon }}</span>
          {{ category }}
          <i v-if="categoryHasNew(category)" aria-hidden="true" />
        </button>
      </div>

      <div class="badge-filter-row rarity-row">
        <button
          v-for="rarity in rarityOptions"
          :key="rarity"
          type="button"
          class="badge-filter rarity-filter"
          :class="{
            active: selectedRarity === rarity,
            [`rarity-${rarity}`]: rarity !== '전체',
          }"
          :style="rarity !== '전체' ? rarityStyle(rarity) : undefined"
          @click="selectedRarity = rarity"
        >
          {{ rarity === "전체" ? "ALL" : rarityMeta[rarity].label }}
        </button>
        <button
          type="button"
          class="badge-filter earned-toggle"
          :class="{ active: showOnlyEarned }"
          @click="showOnlyEarned = !showOnlyEarned"
        >
          ◎ 획득한 것만
        </button>
      </div>
    </section>

    <div class="badge-grid-head">
      <span>{{ filteredBadges.length }}개 표시 중</span>
      <i aria-hidden="true" />
    </div>

    <section v-if="filteredBadges.length" class="badge-grid">
      <article
        v-for="badge in filteredBadges"
        :key="badge.id"
        class="badge-tile"
        :class="{
          earned: badge.earned,
          locked: !badge.earned && !badge.progress,
          equipped: isEquipped(badge.id),
        }"
        :style="rarityStyle(badge.rarity)"
      >
        <div class="badge-tile-bar">
          <span class="badge-stars" aria-label="희귀도">
            <b
              v-for="(active, index) in stars(badge.rarity)"
              :key="index"
              :class="{ active }"
              >★</b
            >
          </span>
          <strong>{{ rarityMeta[badge.rarity].label }}</strong>
          <em v-if="badge.new">NEW</em>
        </div>

        <div class="badge-tile-body">
          <button
            v-if="badge.earned"
            type="button"
            class="badge-equip-btn"
            :class="{ equipped: isEquipped(badge.id) }"
            :disabled="!canEquip(badge.id)"
            :aria-label="
              isEquipped(badge.id)
                ? `${badge.name} 장착 해제`
                : `${badge.name} 대표 뱃지 장착`
            "
            @click="toggleEquip(badge.id)"
          >
            {{ isEquipped(badge.id) ? "×" : "+" }}
          </button>

          <span class="badge-iconbox">{{
            badge.earned ? badge.icon : "▢"
          }}</span>
          <span v-if="isEquipped(badge.id)" class="badge-equipped-label"
            >장착중</span
          >
          <h3>{{ badge.name }}</h3>
          <p>{{ badge.desc }}</p>

          <div class="badge-status">
            <template v-if="badge.earned">
              <span class="earned-mark">◎</span>
              <strong>{{ progressText(badge) }}</strong>
            </template>
            <template v-else-if="badge.progress">
              <span>
                <small>{{ progressText(badge) }}</small>
                <strong>{{ progressPercent(badge) }}%</strong>
              </span>
              <div class="badges-progress" aria-hidden="true">
                <span :style="{ width: `${progressPercent(badge)}%` }" />
              </div>
            </template>
            <template v-else>
              <strong>▸ {{ badge.condition }}</strong>
            </template>
          </div>
        </div>
      </article>
    </section>

    <section v-else class="badge-empty">
      <span>◇</span>
      <strong>NO BADGES FOUND</strong>
    </section>
  </section>
</template>
