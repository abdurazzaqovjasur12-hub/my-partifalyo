<script setup>
import BaseIcon from "../ui/BaseIcon.vue";
import SkillCard from "./SkillCard.vue";
import { t } from "../../i18n/index.js";

defineProps({
  category: { type: Object, required: true },
  /** Position of this panel in the current view (panel + card stagger) */
  order: { type: Number, default: 0 },
  /** "compact" = 2×2 grid (All view), "wide" = single row (one category selected) */
  variant: {
    type: String,
    default: "compact",
    validator: (value) => ["compact", "wide"].includes(value),
  },
});
</script>

<template>
  <article class="skill-category glass" :class="`skill-category--${variant}`" :style="{ '--ci': order }">
    <header class="skill-category__head">
      <span class="skill-category__icon">
        <BaseIcon :name="category.icon" :size="22" />
      </span>
      <div class="skill-category__heading">
        <h3 class="skill-category__title">
          {{ t(`skills.categories.${category.id}.title`) }}
          <span v-if="category.badge" class="skill-category__badge">
            {{ t(`skills.categories.${category.id}.badge`) }}
          </span>
        </h3>
        <p class="skill-category__text">{{ t(`skills.categories.${category.id}.description`) }}</p>
      </div>
    </header>

    <ul class="skill-category__grid">
      <SkillCard
        v-for="(skill, i) in category.skills"
        :key="skill.name"
        :name="skill.name"
        :icon="skill.icon"
        :index="order * category.skills.length + i"
      />
    </ul>
  </article>
</template>

<style scoped>
.skill-category {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 26px;
  padding: 30px;
  border-radius: 22px;
  animation: panelIn 0.6s var(--ease-out) backwards;
  animation-delay: calc(var(--ci) * 90ms);
}

/* Thin glowing top edge */
.skill-category::after {
  content: "";
  position: absolute;
  top: -1px;
  left: 18%;
  right: 18%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.9), transparent);
  pointer-events: none;
}

.skill-category__head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.skill-category__icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 13px;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.1);
  border: 1px solid rgba(var(--accent-rgb), 0.25);
  box-shadow: 0 0 20px rgba(var(--accent-rgb), 0.15);
}

.skill-category__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 6px;
}

.skill-category__badge {
  padding: 2px 10px;
  border-radius: 50px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.12);
  border: 1px solid rgba(var(--accent-rgb), 0.3);
}

.skill-category__text {
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--text-muted);
}

.skill-category__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-top: auto; /* equal-height panels → card grids line up */
}

.skill-category--wide {
  padding: 36px;
}

.skill-category--wide .skill-category__grid {
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.skill-category--wide .skill-category__title {
  font-size: 1.35rem;
}

@keyframes panelIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* Tablet: panels are full width, so a single row of four fits */
@media (max-width: 1024px) {
  .skill-category__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 768px) {
  .skill-category {
    padding: 24px 20px;
    gap: 22px;
    animation-duration: 0.45s;
    animation-delay: calc(var(--ci) * 60ms);
  }

  .skill-category--wide {
    padding: 26px 20px;
  }
}

@media (max-width: 600px) {
  .skill-category__grid,
  .skill-category--wide .skill-category__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>
