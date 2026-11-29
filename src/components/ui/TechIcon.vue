<script setup>
defineProps({
  /** { path, viewBox, fillRule? } */
  icon: { type: Object, required: true },
  size: { type: [Number, String], default: 32 },
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    :viewBox="icon.viewBox"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="icon.path" :fill-rule="icon.fillRule" :clip-rule="icon.fillRule" />
  </svg>
</template>
