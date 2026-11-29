<script setup>
import TechIcon from "../ui/TechIcon.vue";

defineProps({
  name: { type: String, required: true },
  icon: { type: Object, required: true },
  /** Position in the current view, used for the stagger delay */
  index: { type: Number, default: 0 },
});
</script>

<template>
  <li class="skill-card hover-glow" :style="{ '--i': index, '--brand': icon.hex }">
    <span class="skill-card__icon">
      <TechIcon :icon="icon" :size="34" />
    </span>
    <span class="skill-card__name">{{ name }}</span>
  </li>
</template>

<style scoped>
.skill-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 128px;
  padding: 22px 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(var(--accent-rgb), 0.12);
  text-align: center;
  isolation: isolate;
  transition: transform 0.4s var(--ease-out), border-color 0.4s ease, background 0.4s ease;
  /* entrance — paused by the parent until the section is in view */
  /* `backwards` (not `both`) so the finished animation doesn't block the hover transform */
  animation: skillIn 0.6s var(--ease-out) backwards;
  animation-delay: calc(var(--i) * 55ms + 120ms);
}

/* Blue glowing border on hover comes from the global .hover-glow class */

.skill-card__icon {
  display: inline-flex;
  color: #c9d3f5;
  transition: color 0.4s ease, filter 0.4s ease, transform 0.4s var(--ease-out);
}

.skill-card__name {
  font-size: 0.95rem;
  font-weight: 500;
  color: #fff;
  letter-spacing: 0.01em;
}

.skill-card:hover {
  transform: translateY(-4px);
  border-color: transparent;
  background: rgba(var(--accent-rgb), 0.06);
}

.skill-card:hover .skill-card__icon {
  color: var(--brand);
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--brand) 55%, transparent));
  transform: scale(1.08);
}

@keyframes skillIn {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 768px) {
  .skill-card {
    min-height: 112px;
    gap: 12px;
    padding: 18px 10px;
    animation-duration: 0.45s;
    animation-delay: calc(var(--i) * 35ms + 60ms);
  }

  .skill-card__name {
    font-size: 0.9rem;
  }
}

/* Touch devices: no hover, so show brand colours at rest and skip the lift */
@media (hover: none) {
  .skill-card__icon {
    color: var(--brand);
  }

  .skill-card:hover {
    transform: none;
  }
}
</style>
