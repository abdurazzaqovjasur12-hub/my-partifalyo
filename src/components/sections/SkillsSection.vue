<script setup>
import { ref, computed } from "vue";
import SectionLabel from "../ui/SectionLabel.vue";
import SkillTabs from "../skills/SkillTabs.vue";
import SkillCategory from "../skills/SkillCategory.vue";
import AccentText from "../ui/AccentText.vue";
import { skillCategories } from "../../data/skills.js";
import { t } from "../../i18n/index.js";

// recomputed when the language changes
const tabs = computed(() => [
  { id: "all", label: t("skills.all") },
  ...skillCategories.map(({ id }) => ({ id, label: t(`skills.categories.${id}.tab`) })),
]);

const activeTab = ref("all");

const visibleCategories = computed(() =>
  activeTab.value === "all"
    ? skillCategories
    : skillCategories.filter((category) => category.id === activeTab.value)
);

const variant = computed(() => (activeTab.value === "all" ? "compact" : "wide"));
</script>

<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="section-bg skills__bg" aria-hidden="true"></div>

    <div class="container">
      <header class="skills__header">
        <SectionLabel v-reveal>{{ t("skills.label") }}</SectionLabel>
        <h2 id="skills-title" v-reveal class="section-heading skills__title">
          <AccentText path="skills.heading" />
        </h2>
        <p v-reveal class="skills__text">{{ t("skills.text") }}</p>
        <div v-reveal class="skills__tabs">
          <SkillTabs
            v-model="activeTab"
            :tabs="tabs"
            :label="t('skills.tabsLabel')"
            id-prefix="skills-tab"
            panel-id="skills-panel"
          />
        </div>
      </header>

      <!-- Card entrance animations stay paused until this stage scrolls into view -->
      <div v-reveal class="skills__stage">
        <Transition name="skills-switch" mode="out-in">
          <div
            id="skills-panel"
            :key="activeTab"
            class="skills__view"
            :class="`skills__view--${variant}`"
            role="tabpanel"
            :aria-labelledby="`skills-tab-${activeTab}`"
          >
            <SkillCategory
              v-for="(category, index) in visibleCategories"
              :key="category.id"
              :category="category"
              :order="index"
              :variant="variant"
            />
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills__bg {
  background:
    radial-gradient(700px 420px at 50% 0%, rgba(var(--accent-rgb), 0.12), transparent 70%),
    radial-gradient(500px 360px at 0% 85%, rgba(var(--accent-rgb), 0.08), transparent 70%),
    radial-gradient(500px 360px at 100% 70%, rgba(var(--accent-rgb), 0.07), transparent 70%);
}

.skills__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 760px;
  margin: 0 auto 56px;
}

.skills__title {
  margin-bottom: 18px;
}

.skills__text {
  max-width: 600px;
  font-size: 1.08rem;
  line-height: 1.8;
  color: var(--text-muted);
  margin-bottom: 36px;
}

.skills__tabs {
  max-width: 100%;
}

.skills__view {
  display: grid;
  gap: 24px;
}

.skills__view--compact {
  grid-template-columns: repeat(3, 1fr);
}

.skills__view--wide {
  grid-template-columns: 1fr;
  max-width: 980px;
  margin: 0 auto;
}

/* Hold card/panel entrance animations until the stage is revealed */
.skills__stage.reveal:not(.is-visible) :deep(.skill-category),
.skills__stage.reveal:not(.is-visible) :deep(.skill-card) {
  animation-play-state: paused;
}

/* Category switch: quick fade out, then panels/cards animate in */
.skills-switch-enter-active {
  transition: opacity 0.3s ease;
}

.skills-switch-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.skills-switch-enter-from {
  opacity: 0;
}

.skills-switch-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 1024px) {
  .skills__view--compact {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .skills__header {
    margin-bottom: 40px;
  }

  .skills__text {
    font-size: 1rem;
    margin-bottom: 28px;
  }

  .skills__view {
    gap: 18px;
  }
}

@media (max-width: 480px) {
  .skills__tabs {
    width: 100%;
  }
}
</style>
