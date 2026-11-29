<script setup>
import { computed } from "vue";
import { LOCALES, locale, setLocale, t } from "../../i18n/index.js";

const activeIndex = computed(() => LOCALES.findIndex((item) => item.code === locale.value));
</script>

<template>
  <div class="lang" role="group" :aria-label="t('header.language')" :style="{ '--active': activeIndex }">
    <span class="lang__indicator" aria-hidden="true"></span>
    <button
      v-for="item in LOCALES"
      :key="item.code"
      type="button"
      class="lang__btn"
      :class="{ 'lang__btn--active': item.code === locale }"
      :lang="item.code"
      :aria-pressed="item.code === locale"
      :aria-label="item.name"
      :title="item.name"
      @click="setLocale(item.code)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  --btn-w: 38px;
  position: relative;
  display: inline-flex;
  padding: 3px;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--glass-border);
}

/* Sliding highlight behind the active language */
.lang__indicator {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: var(--btn-w);
  border-radius: 50px;
  background: linear-gradient(135deg, var(--accent), var(--blue));
  box-shadow: 0 0 14px rgba(var(--accent-rgb), 0.5);
  transform: translateX(calc(var(--active) * var(--btn-w)));
  transition: transform 0.4s var(--ease-out);
}

.lang__btn {
  position: relative;
  z-index: 1;
  width: var(--btn-w);
  height: 30px;
  border: none;
  border-radius: 50px;
  background: none;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.3s ease;
}

.lang__btn:hover,
.lang__btn--active {
  color: #fff;
}

.lang__btn:focus-visible {
  outline-offset: 1px;
}

/* Comfortable touch targets */
@media (max-width: 768px), (pointer: coarse) {
  .lang {
    --btn-w: 40px;
  }

  .lang__btn {
    height: 38px;
  }
}
</style>
