<script setup>
defineProps({
  href: { type: String, required: true },
  variant: {
    type: String,
    default: "primary",
    validator: (value) => ["primary", "ghost"].includes(value),
  },
});
</script>

<template>
  <a :href="href" class="btn" :class="`btn--${variant}`">
    <slot />
  </a>
</template>

<style scoped>
/* Shared button language: accent gradient + light sweep (matches project/contact buttons) */
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 50px;
  padding: 14px 32px;
  border-radius: 50px;
  overflow: hidden;
  isolation: isolate;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1;
  transition: transform 0.35s var(--ease-out), box-shadow 0.35s ease, background 0.35s ease,
    border-color 0.35s ease;
}

.btn--primary {
  color: #fff;
  background: linear-gradient(135deg, var(--accent), var(--blue));
  box-shadow: 0 0 22px rgba(var(--accent-rgb), 0.4);
}

.btn--primary::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.8s var(--ease-out);
}

.btn--primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 36px rgba(var(--accent-rgb), 0.6);
}

.btn--primary:hover::before {
  transform: translateX(120%);
}

.btn--ghost {
  color: #fff;
  border: 1px solid rgba(var(--accent-rgb), 0.55);
  background: rgba(3, 5, 13, 0.35);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.btn--ghost:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  background: rgba(var(--accent-rgb), 0.15);
  box-shadow: 0 0 26px rgba(var(--accent-rgb), 0.35);
}

.btn:active {
  transform: scale(0.97);
}

@media (max-width: 768px) {
  .btn--ghost {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(3, 5, 13, 0.6);
  }
}

@media (hover: none) {
  .btn:hover {
    transform: none;
  }
}
</style>
