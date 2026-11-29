<script setup>
import { computed } from "vue";
import { tm } from "../../i18n/index.js";

/**
 * Renders a translated heading whose highlighted part can sit anywhere in the
 * sentence (word order differs between languages).
 * The translation at `path` is { before, accent, after }.
 */
const props = defineProps({
  path: { type: String, required: true },
});

const parts = computed(() => tm(props.path) ?? {});
</script>

<template>
  {{ parts.before }}<span class="accent">{{ parts.accent }}</span>{{ parts.after }}
</template>
