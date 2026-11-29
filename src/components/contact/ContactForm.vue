<script setup>
import { computed, nextTick } from "vue";
import FormField from "../ui/FormField.vue";
import BaseIcon from "../ui/BaseIcon.vue";
import FormStatus from "./FormStatus.vue";
import { useContactForm, FIELD_LIMITS } from "../../composables/useContactForm.js";
import { isContactServiceConfigured } from "../../services/contactService.js";
import { t } from "../../i18n/index.js";

const props = defineProps({
  /** Used for the mailto fallback when no form service is configured */
  fallbackEmail: { type: String, default: "" },
});

const { fields, errors, status, feedback, isLoading, onBlur, submit } = useContactForm({
  fallbackEmail: props.fallbackEmail,
});

const statusType = computed(
  () =>
    ({ success: "success", error: "error", invalid: "error", mailto: "info", unavailable: "warning" })[
      status.value
    ]
);

const showDevHint = import.meta.env.DEV && !isContactServiceConfigured;

const handleSubmit = async () => {
  await submit();
  if (status.value === "invalid") {
    // move focus to the first field that needs attention
    await nextTick();
    const first = ["name", "email", "subject", "message"].find((key) => errors.value[key]);
    document.getElementById(`contact-${first}`)?.focus();
  }
};
</script>

<template>
  <form class="contact-form" novalidate :aria-busy="isLoading" @submit.prevent="handleSubmit">
    <div class="contact-form__row">
      <FormField
        id="contact-name"
        v-model="fields.name"
        :label="t('contact.form.name')"
        :placeholder="t('contact.form.namePlaceholder')"
        autocomplete="name"
        required
        :maxlength="FIELD_LIMITS.name.max"
        :error="errors.name"
        @blur="onBlur('name')"
      />
      <FormField
        id="contact-email"
        v-model="fields.email"
        :label="t('contact.form.email')"
        type="email"
        :placeholder="t('contact.form.emailPlaceholder')"
        autocomplete="email"
        required
        :maxlength="FIELD_LIMITS.email.max"
        :error="errors.email"
        @blur="onBlur('email')"
      />
    </div>

    <FormField
      id="contact-subject"
      v-model="fields.subject"
      :label="t('contact.form.subject')"
      :placeholder="t('contact.form.subjectPlaceholder')"
      required
      :maxlength="FIELD_LIMITS.subject.max"
      :error="errors.subject"
      @blur="onBlur('subject')"
    />

    <FormField
      id="contact-message"
      v-model="fields.message"
      :label="t('contact.form.message')"
      multiline
      :placeholder="t('contact.form.messagePlaceholder')"
      required
      counter
      :maxlength="FIELD_LIMITS.message.max"
      :error="errors.message"
      @blur="onBlur('message')"
    />

    <!-- Honeypot against spam bots — hidden from people and screen readers -->
    <div class="contact-form__honeypot" aria-hidden="true">
      <label for="contact-website">Website</label>
      <input id="contact-website" v-model="fields.website" type="text" tabindex="-1" autocomplete="off" />
    </div>

    <div aria-live="polite" class="contact-form__status">
      <Transition name="status">
        <FormStatus v-if="statusType && feedback" :key="status" :type="statusType" :message="feedback" />
      </Transition>
    </div>

    <button type="submit" class="contact-form__submit" :disabled="isLoading">
      <span v-if="isLoading" class="contact-form__spinner" aria-hidden="true"></span>
      <BaseIcon v-else name="send" :size="18" class="contact-form__send-icon" />
      <span>{{ isLoading ? t("contact.form.sending") : t("contact.form.submit") }}</span>
    </button>

    <p v-if="showDevHint" class="contact-form__dev-hint">
      Dev note: no form service is connected. Set <code>VITE_CONTACT_ENDPOINT</code> in
      <code>.env.local</code> (see <code>.env.example</code>). Only visible in development.
    </p>
  </form>
</template>

<style scoped>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.contact-form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.contact-form__honeypot {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.contact-form__status:empty {
  display: none;
}

/* ---------- Submit button ---------- */
.contact-form__submit {
  position: relative;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 190px;
  margin-top: 6px;
  padding: 15px 30px;
  border: none;
  border-radius: 50px;
  overflow: hidden;
  isolation: isolate;
  font: inherit;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  background: linear-gradient(135deg, var(--accent), var(--blue));
  box-shadow: 0 0 22px rgba(var(--accent-rgb), 0.4);
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease, opacity 0.3s ease;
}

/* Light sweep */
.contact-form__submit::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.8s var(--ease-out);
}

.contact-form__send-icon {
  transition: transform 0.4s var(--ease-out);
}

.contact-form__submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 0 36px rgba(var(--accent-rgb), 0.65);
}

.contact-form__submit:hover:not(:disabled)::before {
  transform: translateX(120%);
}

.contact-form__submit:hover:not(:disabled) .contact-form__send-icon {
  transform: translate(3px, -3px) rotate(8deg);
}

.contact-form__submit:active:not(:disabled) {
  transform: scale(0.97);
}

.contact-form__submit:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.contact-form__submit:disabled {
  cursor: progress;
  opacity: 0.85;
}

.contact-form__spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.contact-form__dev-hint {
  font-size: 0.8rem;
  line-height: 1.5;
  color: #ffc15c;
  opacity: 0.85;
}

.contact-form__dev-hint code {
  font-size: 0.78rem;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
}

/* Status message transition */
.status-enter-active,
.status-leave-active {
  transition: opacity 0.3s ease, transform 0.3s var(--ease-out);
}

.status-enter-from,
.status-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 600px) {
  .contact-form__row {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .contact-form__submit {
    align-self: stretch;
  }
}
</style>
