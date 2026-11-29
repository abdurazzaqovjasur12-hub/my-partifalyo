<script setup>
import { computed } from "vue";
import BaseIcon from "../ui/BaseIcon.vue";
import { t } from "../../i18n/index.js";

const props = defineProps({
  /** Built image URL, or null to show the styled placeholder */
  src: { type: String, default: null },
  title: { type: String, required: true },
  /** 1-based number shown in the corner */
  number: { type: Number, default: 1 },
});

const initials = computed(() =>
  props.title
    .split(/[\s\-_]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("")
);

const label = computed(() => String(props.number).padStart(2, "0"));
</script>

<template>
  <div class="project-preview">
    <div class="project-preview__media">
      <img
        v-if="src"
        class="project-preview__img"
        :src="src"
        :alt="t('projects.previewAlt', { title })"
        width="1600"
        height="1000"
        loading="lazy"
        decoding="async"
      />
      <div v-else class="project-preview__placeholder" aria-hidden="true">
        <span class="project-preview__initials">{{ initials }}</span>
        <span class="project-preview__hint">
          <BaseIcon name="image" :size="16" />
          {{ t("projects.previewSoon") }}
        </span>
      </div>
    </div>

    <span class="project-preview__number" aria-hidden="true">{{ label }}</span>
  </div>
</template>

<style scoped>
.project-preview {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 18px;
  background: #0c0e16;
  isolation: isolate;
}

/* Bottom fade into the card + subtle vignette (cinematic look) */
.project-preview::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to top, rgba(8, 9, 13, 0.75) 0%, rgba(8, 9, 13, 0) 45%),
    radial-gradient(120% 90% at 50% 40%, transparent 60%, rgba(0, 0, 0, 0.45) 100%);
}

.project-preview__media {
  width: 100%;
  height: 100%;
  transition: transform 0.9s var(--ease-out);
}

.project-preview__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Placeholder until a real screenshot is added */
.project-preview__placeholder {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(60% 70% at 50% 45%, rgba(var(--accent-rgb), 0.28), transparent 70%),
    linear-gradient(160deg, #0d1226 0%, #08090d 70%);
}

.project-preview__placeholder::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(var(--accent-rgb), 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(var(--accent-rgb), 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 10%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 10%, transparent 75%);
}

.project-preview__initials {
  position: relative;
  font-size: clamp(3rem, 7vw, 5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.04em;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(var(--accent-rgb), 0.85);
  text-shadow: 0 0 40px rgba(var(--accent-rgb), 0.45);
}

.project-preview__hint {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.project-preview__number {
  position: absolute;
  top: 16px;
  left: 18px;
  z-index: 1;
  padding: 4px 12px;
  border-radius: 50px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #fff;
  background: rgba(8, 9, 13, 0.55);
  border: 1px solid rgba(var(--accent-rgb), 0.3);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

@media (max-width: 768px) {
  .project-preview {
    border-radius: 14px;
  }

  .project-preview__number {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(8, 9, 13, 0.8);
  }
}
</style>
