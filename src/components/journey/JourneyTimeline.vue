<script setup>
import { ref, computed } from "vue";
import JourneyItem from "./JourneyItem.vue";
import { useScrollProgress } from "../../composables/useScrollProgress.js";

defineProps({
  /** [{ title, text, upcoming? }] */
  steps: { type: Array, required: true },
});

const track = ref(null);
const { progress, height } = useScrollProgress(track, { anchor: 0.6 });

// transform-only updates keep the scroll animation on the compositor
const fillStyle = computed(() => ({ transform: `scaleY(${progress.value})` }));
const sparkStyle = computed(() => ({
  transform: `translate(-50%, ${progress.value * height.value}px)`,
  opacity: progress.value > 0 && progress.value < 1 ? 1 : 0,
}));
</script>

<template>
  <div class="timeline">
    <div ref="track" class="timeline__track" aria-hidden="true">
      <span class="timeline__fill" :style="fillStyle"></span>
      <span class="timeline__spark" :style="sparkStyle"></span>
    </div>

    <ol class="timeline__list">
      <JourneyItem
        v-for="(step, index) in steps"
        :key="step.id"
        v-reveal
        :step="step"
        :number="index + 1"
        :side="index % 2 === 0 ? 'left' : 'right'"
      />
    </ol>
  </div>
</template>

<style scoped>
.timeline {
  --line-x: 50%;
  --line-top: 44px; /* centre of the first node (node margin + half its size) */
  position: relative;
}

/* Wide, transparent box so the glow isn't clipped by the fade-out mask */
.timeline__track {
  position: absolute;
  top: var(--line-top);
  bottom: 0;
  left: var(--line-x);
  width: 40px;
  transform: translateX(-50%);
  pointer-events: none;
  /* the line fades out at the end — the journey continues */
  -webkit-mask-image: linear-gradient(to bottom, #000 85%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 85%, transparent 100%);
}

/* Base (unfilled) line */
.timeline__track::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  background: rgba(var(--accent-rgb), 0.14);
}

.timeline__fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(50% - 1px);
  width: 2px;
  background: linear-gradient(to bottom, rgba(var(--accent-rgb), 0.4), var(--accent));
  box-shadow: 0 0 12px rgba(var(--accent-rgb), 0.8);
  transform-origin: top center;
  will-change: transform;
}

.timeline__spark {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 10px 3px rgba(var(--accent-rgb), 0.9), 0 0 30px 8px rgba(var(--accent-rgb), 0.45);
  transition: opacity 0.3s ease;
  will-change: transform;
}

.timeline__list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

@media (max-width: 900px) {
  .timeline {
    --line-x: 24px; /* centre of the 48px rail column in JourneyItem */
    --line-top: 39px;
  }

  .timeline__list {
    gap: 28px;
  }
}

@media (max-width: 768px) {
  .timeline__list {
    gap: 22px;
  }
}
</style>
