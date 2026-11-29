<script setup>
import { t } from "../../i18n/index.js";

defineProps({
  /** External URL. Empty → rendered as an unavailable (non-clickable) pill */
  href: { type: String, default: "" },
  label: { type: String, required: true },
  variant: {
    type: String,
    default: "primary",
    validator: (value) => ["primary", "ghost"].includes(value),
  },
});
</script>

<template>
  <a
    v-if="href"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="project-link"
    :class="`project-link--${variant}`"
  >
    <span class="project-link__icon"><slot name="icon" /></span>
    <span>{{ label }}</span>
    <span class="visually-hidden">{{ t("common.newTab") }}</span>
  </a>
  <span
    v-else
    class="project-link project-link--disabled"
    :class="`project-link--${variant}`"
    aria-disabled="true"
    :title="t('projects.linkSoon')"
  >
    <span class="project-link__icon"><slot name="icon" /></span>
    <span>{{ label }}</span>
  </span>
</template>

<style scoped>
.project-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 50px;
  font-size: 0.92rem;
  font-weight: 500;
  line-height: 1;
  overflow: hidden;
  isolation: isolate;
  transition: color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s var(--ease-out);
}

.project-link__icon {
  display: inline-flex;
  transition: transform 0.35s var(--ease-out);
}

/* Primary: solid accent with a light sweep on hover */
.project-link--primary {
  color: #fff;
  background: linear-gradient(135deg, var(--accent), var(--blue));
  box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.35);
}

.project-link--primary::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.7s var(--ease-out);
}

/* Ghost: outlined, fills with a soft glow on hover */
.project-link--ghost {
  color: #fff;
  border: 1px solid rgba(var(--accent-rgb), 0.4);
  background: rgba(var(--accent-rgb), 0.06);
}

a.project-link:hover {
  transform: translateY(-2px);
}

a.project-link--primary:hover {
  box-shadow: 0 0 30px rgba(var(--accent-rgb), 0.6);
}

a.project-link--primary:hover::before {
  transform: translateX(120%);
}

a.project-link--primary:hover .project-link__icon {
  transform: translate(2px, -2px);
}

a.project-link--ghost:hover {
  border-color: var(--accent);
  box-shadow: 0 0 22px rgba(var(--accent-rgb), 0.35);
  background: rgba(var(--accent-rgb), 0.12);
}

a.project-link--ghost:hover .project-link__icon {
  transform: rotate(-8deg) scale(1.1);
}

.project-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* No URL yet */
.project-link--disabled {
  opacity: 0.4;
  cursor: not-allowed;
  box-shadow: none;
  filter: grayscale(0.4);
}

/* Comfortable touch targets (≥ 44px) on phones and touch tablets */
@media (max-width: 768px), (pointer: coarse) {
  .project-link {
    min-height: 44px;
    padding: 12px 20px;
  }
}

@media (hover: none) {
  a.project-link:hover {
    transform: none;
  }
}
</style>
