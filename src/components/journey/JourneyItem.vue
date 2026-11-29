<script setup>
import { computed } from "vue";
import { t } from "../../i18n/index.js";

const props = defineProps({
  /** { id, upcoming? } from src/data/journey.js — texts come from journey.steps.<id> */
  step: { type: Object, required: true },
  number: { type: Number, required: true },
  /** Which side of the centre line the card sits on (desktop only) */
  side: {
    type: String,
    default: "left",
    validator: (value) => ["left", "right"].includes(value),
  },
});

const label = computed(() => String(props.number).padStart(2, "0"));
</script>

<template>
  <li
    class="journey-item"
    :class="[`journey-item--${side}`, { 'journey-item--upcoming': step.upcoming }]"
  >
    <span class="journey-item__ghost" aria-hidden="true">{{ label }}</span>

    <span class="journey-item__node" aria-hidden="true">
      <span class="journey-item__dot"></span>
    </span>

    <article class="journey-item__card glass hover-glow">
      <p class="journey-item__step">
        <span>{{ label }}</span>
        <span v-if="step.upcoming" class="journey-item__badge">{{ t("journey.next") }}</span>
      </p>
      <h3 class="journey-item__title">{{ t(`journey.steps.${step.id}.title`) }}</h3>
      <p class="journey-item__text">{{ t(`journey.steps.${step.id}.text`) }}</p>
    </article>
  </li>
</template>

<style scoped>
/* Desktop: [card | node | ghost number] or mirrored */
.journey-item {
  --node: 20px;
  --rail: 104px; /* width of the centre column holding the node */
  display: grid;
  grid-template-columns: 1fr var(--rail) 1fr;
  align-items: start;
}

/* The root's reveal class is only used as a trigger; children animate instead */
.journey-item.reveal {
  opacity: 1;
  transform: none;
}

/* ---------- Card ---------- */
/* Surface + hover glow come from the global .glass / .hover-glow classes */
.journey-item__card {
  grid-row: 1;
  padding: 30px 32px;
  border-radius: 22px;
  transition: opacity 0.8s ease, transform 0.8s var(--ease-out);
}

.journey-item--left .journey-item__card {
  grid-column: 1;
}

.journey-item--right .journey-item__card {
  grid-column: 3;
}

.journey-item__step {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  color: var(--accent);
}

.journey-item__badge {
  padding: 2px 10px;
  border-radius: 50px;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: rgba(var(--accent-rgb), 0.14);
  border: 1px solid rgba(var(--accent-rgb), 0.35);
}

.journey-item__title {
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.25;
  margin-bottom: 10px;
}

.journey-item__text {
  font-size: 0.98rem;
  line-height: 1.7;
  color: var(--text-muted);
}

/* ---------- Node on the line ---------- */
.journey-item__node {
  position: relative;
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  width: var(--node);
  height: var(--node);
  margin-top: 34px;
  border-radius: 50%;
  border: 2px solid rgba(var(--accent-rgb), 0.45);
  background: var(--bg-deep);
  transition: border-color 0.6s ease, box-shadow 0.6s ease, transform 0.4s var(--ease-out);
}

/* Connector from the node to the card */
.journey-item__node::before {
  content: "";
  position: absolute;
  top: 50%;
  width: calc((var(--rail) - var(--node)) / 2);
  height: 1px;
  background: linear-gradient(90deg, rgba(var(--accent-rgb), 0.6), rgba(var(--accent-rgb), 0.05));
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 0.6s var(--ease-out) 0.2s;
}

.journey-item--right .journey-item__node::before {
  left: 100%;
}

.journey-item--left .journey-item__node::before {
  right: 100%;
  transform-origin: right center;
  background: linear-gradient(270deg, rgba(var(--accent-rgb), 0.6), rgba(var(--accent-rgb), 0.05));
}

.journey-item__dot {
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--accent);
  transform: scale(0);
  transition: transform 0.5s var(--ease-out) 0.1s;
}

/* ---------- Big outlined number on the empty side ---------- */
.journey-item__ghost {
  grid-row: 1;
  align-self: center;
  font-size: clamp(4rem, 8vw, 7rem);
  font-weight: 800;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgba(var(--accent-rgb), 0.28);
  user-select: none;
  transition: opacity 1s ease 0.15s, transform 1s var(--ease-out) 0.15s;
}

.journey-item--left .journey-item__ghost {
  grid-column: 3;
  justify-self: start;
}

.journey-item--right .journey-item__ghost {
  grid-column: 1;
  justify-self: end;
}

/* ---------- Scroll reveal ---------- */
.journey-item.reveal .journey-item__card {
  opacity: 0;
}

.journey-item--left.reveal .journey-item__card {
  transform: translateX(-40px);
}

.journey-item--right.reveal .journey-item__card {
  transform: translateX(40px);
}

.journey-item.reveal .journey-item__ghost {
  opacity: 0;
  transform: translateY(20px);
}

.journey-item.reveal.is-visible .journey-item__card,
.journey-item.reveal.is-visible .journey-item__ghost {
  opacity: 1;
  transform: none;
}

/* Node lights up once its stage is revealed (or always without JS) */
.journey-item:not(.reveal) .journey-item__node,
.journey-item.is-visible .journey-item__node {
  border-color: var(--accent);
  box-shadow: 0 0 0 5px rgba(var(--accent-rgb), 0.12), 0 0 22px rgba(var(--accent-rgb), 0.7);
}

.journey-item:not(.reveal) .journey-item__dot,
.journey-item.is-visible .journey-item__dot {
  transform: scale(1);
}

.journey-item:not(.reveal) .journey-item__node::before,
.journey-item.is-visible .journey-item__node::before {
  transform: scaleX(1);
}

/* Upcoming stage: hollow node with a soft pulse */
.journey-item--upcoming .journey-item__dot {
  background: transparent;
  border: 2px dashed rgba(var(--accent-rgb), 0.9);
  inset: 2px;
}

.journey-item--upcoming.is-visible .journey-item__node {
  animation: nodePulse 2.4s ease-in-out infinite;
}

@keyframes nodePulse {
  0%, 100% { box-shadow: 0 0 0 5px rgba(var(--accent-rgb), 0.12), 0 0 22px rgba(var(--accent-rgb), 0.6); }
  50%      { box-shadow: 0 0 0 10px rgba(var(--accent-rgb), 0.04), 0 0 30px rgba(var(--accent-rgb), 0.9); }
}

/* ---------- Hover (declared after reveal so it wins) ---------- */
.journey-item__card:hover,
.journey-item.reveal.is-visible .journey-item__card:hover {
  transform: translateY(-4px);
}

.journey-item:hover .journey-item__node {
  transform: scale(1.15);
}

/* ---------- Tablet / mobile: single column, line on the left ---------- */
@media (max-width: 900px) {
  .journey-item {
    --rail: 48px;
    --node: 18px;
    grid-template-columns: var(--rail) 1fr;
  }

  .journey-item--left .journey-item__card,
  .journey-item--right .journey-item__card {
    grid-column: 2;
  }

  .journey-item__node {
    grid-column: 1;
    margin-top: 30px;
  }

  .journey-item--left .journey-item__node::before {
    right: auto;
    left: 100%;
    transform-origin: left center;
    background: linear-gradient(90deg, rgba(var(--accent-rgb), 0.6), rgba(var(--accent-rgb), 0.05));
  }

  .journey-item__ghost {
    display: none;
  }

  .journey-item--left.reveal .journey-item__card,
  .journey-item--right.reveal .journey-item__card {
    transform: translateX(24px);
  }
}

@media (max-width: 768px) {
  .journey-item__card {
    padding: 22px 22px;
    border-radius: 18px;
    transition-duration: 0.6s;
  }

  .journey-item__title {
    font-size: 1.2rem;
  }

  .journey-item__text {
    font-size: 0.95rem;
  }
}

/* Touch devices: no hover lift */
@media (hover: none) {
  .journey-item__card:hover,
  .journey-item.reveal.is-visible .journey-item__card:hover {
    transform: none;
  }

  .journey-item:hover .journey-item__node {
    transform: none;
  }
}
</style>
