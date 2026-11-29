<script setup>
import BaseIcon from "../ui/BaseIcon.vue";

defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  text: { type: String, required: true },
});
</script>

<template>
  <li class="about-card glass hover-glow">
    <span class="about-card__icon">
      <BaseIcon :name="icon" />
    </span>
    <h3 class="about-card__title">{{ title }}</h3>
    <p class="about-card__text">{{ text }}</p>
  </li>
</template>

<style scoped>
/* Surface + hover glow come from the global .glass / .hover-glow classes */
.about-card {
  padding: 34px 30px;
  border-radius: 20px;
}

/* Reveal and hover share `transform`; keep the hover lift small */
.about-card.reveal.is-visible {
  transition: opacity 0.8s ease, transform 0.5s var(--ease-out);
}

.about-card:hover,
.about-card.reveal.is-visible:hover {
  transform: translateY(-4px);
}

.about-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: 22px;
  border-radius: 14px;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.1);
  border: 1px solid rgba(var(--accent-rgb), 0.25);
  box-shadow: 0 0 22px rgba(var(--accent-rgb), 0.15);
  transition: background 0.4s ease, color 0.4s ease;
}

.about-card:hover .about-card__icon {
  background: var(--accent);
  color: #fff;
}

.about-card__title {
  position: relative;
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.about-card__text {
  position: relative;
  color: var(--text-muted);
  font-size: 0.98rem;
  line-height: 1.7;
}

@media (max-width: 1024px) {
  .about-card {
    padding: 28px 24px;
  }
}

/* Touch devices: no hover lift (avoids sticky hover states) */
@media (hover: none) {
  .about-card:hover,
  .about-card.reveal.is-visible:hover {
    transform: none;
  }
}
</style>
