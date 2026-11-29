<script setup>
import { computed } from "vue";
import BaseIcon from "../ui/BaseIcon.vue";

const props = defineProps({
  /** "success" | "error" | "info" | "warning" */
  type: { type: String, default: "info" },
  message: { type: String, required: true },
});

const icon = computed(() => ({ success: "check", error: "alert", warning: "alert", info: "info" })[props.type]);
</script>

<template>
  <div class="form-status" :class="`form-status--${type}`">
    <BaseIcon :name="icon" :size="20" class="form-status__icon" />
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.form-status {
  --tone: var(--accent-rgb);
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: #fff;
  background: rgba(var(--tone), 0.1);
  border: 1px solid rgba(var(--tone), 0.35);
}

.form-status--success { --tone: 74, 222, 158; }
.form-status--error   { --tone: 255, 107, 129; }
.form-status--warning { --tone: 255, 193, 92; }

.form-status__icon {
  flex: none;
  margin-top: 1px;
  color: rgb(var(--tone));
}
</style>
