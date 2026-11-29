<script setup>
import { computed } from "vue";
import { siGithub } from "simple-icons";
import BaseIcon from "../ui/BaseIcon.vue";
import TechIcon from "../ui/TechIcon.vue";
import ProjectPreview from "./ProjectPreview.vue";
import ProjectLink from "./ProjectLink.vue";
import { resolveImage } from "../../utils/images.js";
import { t, localized } from "../../i18n/index.js";

const props = defineProps({
  /** One entry from src/data/projects.js */
  project: { type: Object, required: true },
  /** 1-based position, shown on the preview */
  number: { type: Number, default: 1 },
});

const imageUrl = computed(() => resolveImage(props.project.image));
const technologies = computed(() => props.project.technologies ?? []);
// description may be one string or { uz, ru, en }
const description = computed(() => localized(props.project.description));
const subtitle = computed(() => localized(props.project.subtitle));
const title = computed(() => localized(props.project.title));
const githubIcon = { path: siGithub.path, viewBox: "0 0 24 24" };
</script>

<template>
  <article class="project-card glass hover-glow">
    <ProjectPreview :src="imageUrl" :title="title" :number="number" />

    <div class="project-card__body">
      <h3 class="project-card__title">{{ title }}</h3>
      <p v-if="subtitle" class="project-card__subtitle">{{ subtitle }}</p>

      <p v-if="description" class="project-card__text">{{ description }}</p>
      <p v-else class="project-card__text project-card__text--empty">{{ t("projects.noDescription") }}</p>

      <ul v-if="technologies.length" class="project-card__tech" :aria-label="t('projects.technologies')">
        <li v-for="tech in technologies" :key="tech" class="project-card__chip">{{ tech }}</li>
      </ul>

      <div class="project-card__links">
        <ProjectLink :href="project.liveUrl" :label="t('projects.liveDemo')" variant="primary">
          <template #icon><BaseIcon name="external" :size="16" /></template>
        </ProjectLink>
        <ProjectLink :href="project.githubUrl" :label="t('projects.github')" variant="ghost">
          <template #icon><TechIcon :icon="githubIcon" :size="16" /></template>
        </ProjectLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* Surface + blue glowing border come from the global .glass / .hover-glow classes */
.project-card {
  display: flex;
  flex-direction: column;
  padding: 14px;
  border-radius: 26px;
}

/* Reveal and hover share `transform` */
.project-card.reveal.is-visible {
  transition: opacity 0.9s ease, transform 0.6s var(--ease-out);
}

.project-card:hover,
.project-card.reveal.is-visible:hover {
  transform: translateY(-6px);
}

/* Smooth image zoom */
.project-card:hover :deep(.project-preview__media) {
  transform: scale(1.06);
}

.project-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px 14px 12px;
}

.project-card__title {
  font-size: clamp(1.35rem, 2.2vw, 1.7rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.01em;
  margin-bottom: 12px;
}

.project-card__subtitle {
  margin: -4px 0 14px;
  font-size: 0.92rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--accent);
}

.project-card__text {
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 20px;
}

.project-card__text--empty {
  font-style: italic;
  opacity: 0.7;
}

.project-card__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.project-card__chip {
  padding: 5px 12px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #dbe2ff;
  background: rgba(var(--accent-rgb), 0.1);
  border: 1px solid rgba(var(--accent-rgb), 0.22);
}

.project-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: auto; /* keep buttons aligned at the bottom of equal-height cards */
}

@media (max-width: 768px) {
  .project-card {
    padding: 10px;
    border-radius: 20px;
  }

  .project-card__body {
    padding: 20px 10px 10px;
  }
}

/* Touch devices: no hover lift / zoom */
@media (hover: none) {
  .project-card:hover,
  .project-card.reveal.is-visible:hover {
    transform: none;
  }

  .project-card:hover :deep(.project-preview__media) {
    transform: none;
  }
}
</style>
