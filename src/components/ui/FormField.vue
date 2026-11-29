<script setup>
import { computed } from "vue";

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, default: "text" },
  /** Render a <textarea> instead of an <input> */
  multiline: { type: Boolean, default: false },
  rows: { type: Number, default: 6 },
  error: { type: String, default: "" },
  required: { type: Boolean, default: false },
  placeholder: { type: String, default: "" },
  autocomplete: { type: String, default: "off" },
  maxlength: { type: Number, default: undefined },
  /** Show "n / maxlength" under the field */
  counter: { type: Boolean, default: false },
});

defineEmits(["blur"]);

const model = defineModel({ type: String, default: "" });
const errorId = computed(() => `${props.id}-error`);
</script>

<template>
  <div class="field" :class="{ 'field--invalid': error }">
    <label :for="id" class="field__label">
      {{ label }}<span v-if="required" class="field__required" aria-hidden="true">*</span>
    </label>

    <div class="field__control">
      <textarea
        v-if="multiline"
        :id="id"
        v-model="model"
        class="field__input field__input--textarea"
        :rows="rows"
        :placeholder="placeholder"
        :maxlength="maxlength"
        :required="required"
        :aria-invalid="error ? 'true' : 'false'"
        :aria-describedby="error ? errorId : undefined"
        @blur="$emit('blur')"
      ></textarea>
      <input
        v-else
        :id="id"
        v-model="model"
        class="field__input"
        :type="type"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :maxlength="maxlength"
        :required="required"
        :aria-invalid="error ? 'true' : 'false'"
        :aria-describedby="error ? errorId : undefined"
        @blur="$emit('blur')"
      />
    </div>

    <div class="field__meta">
      <Transition name="field-error">
        <p v-if="error" :id="errorId" class="field__error">{{ error }}</p>
      </Transition>
      <span v-if="counter && maxlength" class="field__counter">{{ model.length }} / {{ maxlength }}</span>
    </div>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field__label {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: color 0.3s ease;
}

.field__required {
  margin-left: 3px;
  color: var(--accent);
}

.field__control {
  position: relative;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(var(--accent-rgb), 0.16);
  transition: border-color 0.3s ease, box-shadow 0.35s ease, background 0.3s ease;
}

/* Animated glow underline on focus */
.field__control::after {
  content: "";
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.8);
  transform: scaleX(0);
  transition: transform 0.45s var(--ease-out);
  pointer-events: none;
}

.field__input {
  display: block;
  width: 100%;
  padding: 14px 16px;
  border: none;
  outline: none;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 0.98rem;
  line-height: 1.5;
}

.field__input--textarea {
  resize: vertical;
  min-height: 140px;
}

.field__input::placeholder {
  color: rgba(169, 179, 204, 0.5);
}

.field:hover .field__control {
  border-color: rgba(var(--accent-rgb), 0.32);
}

.field:focus-within .field__label {
  color: #fff;
}

.field:focus-within .field__control {
  border-color: rgba(var(--accent-rgb), 0.6);
  background: rgba(var(--accent-rgb), 0.05);
  box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.1), 0 0 24px rgba(var(--accent-rgb), 0.15);
}

.field:focus-within .field__control::after {
  transform: scaleX(1);
}

/* Error state */
.field--invalid .field__control {
  border-color: rgba(255, 107, 129, 0.65);
}

.field--invalid:focus-within .field__control {
  box-shadow: 0 0 0 4px rgba(255, 107, 129, 0.12);
}

.field--invalid .field__control::after {
  background: linear-gradient(90deg, transparent, #ff6b81, transparent);
  box-shadow: 0 0 10px rgba(255, 107, 129, 0.7);
}

.field__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  min-height: 1.2em;
}

.field__error {
  font-size: 0.82rem;
  color: #ff8fa0;
}

.field__counter {
  margin-left: auto;
  font-size: 0.78rem;
  color: rgba(169, 179, 204, 0.7);
  font-variant-numeric: tabular-nums;
}

.field-error-enter-active,
.field-error-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.field-error-enter-from,
.field-error-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
