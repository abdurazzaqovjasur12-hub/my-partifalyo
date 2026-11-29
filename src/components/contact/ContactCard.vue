<script setup>
import { computed } from "vue";
import BaseIcon from "../ui/BaseIcon.vue";
import TechIcon from "../ui/TechIcon.vue";
import { t } from "../../i18n/index.js";

const props = defineProps({
  label: { type: String, required: true },
  /** Text to display; empty → "Coming soon" */
  value: { type: String, default: "" },
  /** Optional link; external links open in a new tab */
  href: { type: String, default: "" },
  external: { type: Boolean, default: false },
  /** BaseIcon name (string) or brand icon object { path, viewBox } */
  icon: { type: [String, Object], required: true },
});

const tag = computed(() => (props.value && props.href ? "a" : "div"));
const linkAttrs = computed(() =>
  tag.value === "a"
    ? { href: props.href, ...(props.external && { target: "_blank", rel: "noopener noreferrer" }) }
    : {}
);
</script>

<template>
  <component
    :is="tag"
    class="contact-card glass"
    :class="{ 'contact-card--link hover-glow': tag === 'a' }"
    v-bind="linkAttrs"
  >
    <span class="contact-card__icon" aria-hidden="true">
      <BaseIcon v-if="typeof icon === 'string'" :name="icon" :size="22" />
      <TechIcon v-else :icon="icon" :size="20" />
    </span>
    <span class="contact-card__body">
      <span class="contact-card__label">{{ label }}</span>
      <span v-if="value" class="contact-card__value">{{ value }}</span>
      <span v-else class="contact-card__value contact-card__value--empty">{{ t("common.comingSoon") }}</span>
    </span>
    <span v-if="external && tag === 'a'" class="visually-hidden">{{ t("common.newTab") }}</span>
  </component>
</template>

<style scoped>
/* Surface from global .glass; links also get .hover-glow */
.contact-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
  padding: 20px;
  border-radius: 18px;
}

.contact-card.reveal.is-visible {
  transition: opacity 0.8s ease, transform 0.45s var(--ease-out);
}

.contact-card--link:hover,
.contact-card--link.reveal.is-visible:hover {
  transform: translateY(-3px);
}

.contact-card--link:focus-visible::before {
  opacity: 1;
}

.contact-card--link:focus-visible {
  outline: none;
}

.contact-card__icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.1);
  border: 1px solid rgba(var(--accent-rgb), 0.25);
  box-shadow: 0 0 20px rgba(var(--accent-rgb), 0.15);
  transition: background 0.4s ease, color 0.4s ease;
}

.contact-card--link:hover .contact-card__icon {
  background: var(--accent);
  color: #fff;
}

.contact-card__body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.contact-card__label {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.contact-card__value {
  font-size: 0.98rem;
  font-weight: 500;
  color: #fff;
  overflow-wrap: anywhere;
}

.contact-card__value--empty {
  font-style: italic;
  font-weight: 400;
  color: rgba(169, 179, 204, 0.7);
}

@media (max-width: 768px) {
  .contact-card {
    padding: 16px;
  }
}

@media (hover: none) {
  .contact-card--link:hover,
  .contact-card--link.reveal.is-visible:hover {
    transform: none;
  }
}
</style>
