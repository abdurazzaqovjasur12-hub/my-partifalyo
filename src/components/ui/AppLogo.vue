<script setup>
import { useId } from "vue";
import { t } from "../../i18n/index.js";

defineProps({
  /** Show the "Jasur." wordmark next to the monogram */
  withName: { type: Boolean, default: true },
  size: { type: Number, default: 38 },
});

// unique gradient id — the logo appears in both header and footer
const gradientId = `logo-grad-${useId()}`;
</script>

<template>
  <a href="#home" class="logo" :aria-label="t('header.logo')">
    <!-- JA monogram inside a glowing hexagon -->
    <svg
      class="logo__mark"
      :width="size"
      :height="size"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient :id="gradientId" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#a9baff" />
          <stop offset="1" stop-color="#4f6bff" />
        </linearGradient>
      </defs>
      <path
        class="logo__hex"
        d="M20 2.5 35.2 11.25v17.5L20 37.5 4.8 28.75v-17.5Z"
        :stroke="`url(#${gradientId})`"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
      <g stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <!-- J -->
        <path d="M15.5 12.5v10.5a4.5 4.5 0 0 1-8.2 2.6" />
        <!-- A -->
        <path d="M17.6 28.5 23.8 11.5l6.2 17" />
        <path d="M20.3 22.6h7" />
      </g>
    </svg>

    <span v-if="withName" class="logo__name">Jasur<span class="logo__dot">.</span></span>
  </a>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: #fff;
  line-height: 1;
}

.logo__mark {
  flex: none;
  filter: drop-shadow(0 0 6px rgba(var(--accent-rgb), 0.45));
  transition: filter 0.4s ease, transform 0.5s var(--ease-out);
}

.logo__hex {
  fill: rgba(var(--accent-rgb), 0.1);
  transition: fill 0.4s ease;
}

.logo__name {
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: 0.01em;
}

.logo__dot {
  color: var(--accent);
  text-shadow: 0 0 12px rgba(var(--accent-rgb), 0.8);
}

.logo:hover .logo__mark {
  filter: drop-shadow(0 0 12px rgba(var(--accent-rgb), 0.8));
  transform: rotate(-6deg) scale(1.05);
}

.logo:hover .logo__hex {
  fill: rgba(var(--accent-rgb), 0.22);
}

@media (max-width: 768px) {
  .logo__name {
    font-size: 1.3rem;
  }
}

@media (hover: none) {
  .logo:hover .logo__mark {
    transform: none;
  }
}
</style>
