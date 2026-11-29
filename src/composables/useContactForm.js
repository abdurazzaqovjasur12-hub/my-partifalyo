import { reactive, ref, computed, watch } from "vue";
import {
  isContactServiceConfigured,
  sendContactMessage,
  buildComposeLink,
} from "../services/contactService.js";
import { t } from "../i18n/index.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FIELD_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 120 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
};

// Rules return a translation key (under contact.errors) or "" when valid.
const rules = {
  name: (v) => (!v ? "nameRequired" : v.length < FIELD_LIMITS.name.min ? "nameShort" : ""),
  email: (v) => (!v ? "emailRequired" : !EMAIL_PATTERN.test(v) ? "emailInvalid" : ""),
  subject: (v) => (!v ? "subjectRequired" : v.length < FIELD_LIMITS.subject.min ? "subjectShort" : ""),
  message: (v) => (!v ? "messageRequired" : v.length < FIELD_LIMITS.message.min ? "messageShort" : ""),
};

/**
 * Contact form state + validation + submission.
 * status: "idle" | "loading" | "success" | "error" | "mailto" | "unavailable" | "invalid"
 *
 * Errors and feedback are stored as translation keys + params and translated in
 * computed values, so messages switch language instantly when the locale changes.
 */
export function useContactForm({ fallbackEmail = "" } = {}) {
  const fields = reactive({ name: "", email: "", subject: "", message: "", website: "" });
  const errorKeys = reactive({ name: "", email: "", subject: "", message: "" });
  const touched = reactive({ name: false, email: false, subject: false, message: false });
  const status = ref("idle");
  const feedbackState = ref(null); // { key, params }

  const isLoading = computed(() => status.value === "loading");

  /** Translated error message per field ("" when valid) */
  const errors = computed(() =>
    Object.fromEntries(
      Object.entries(errorKeys).map(([field, key]) => [
        field,
        key ? t(`contact.errors.${key}`, { min: FIELD_LIMITS[field].min }) : "",
      ])
    )
  );

  /** Translated status message ("" when none) */
  const feedback = computed(() =>
    feedbackState.value ? t(feedbackState.value.key, feedbackState.value.params) : ""
  );

  const clean = (key) => fields[key].trim();

  const validateField = (key) => {
    errorKeys[key] = rules[key](clean(key));
    return !errorKeys[key];
  };

  const validateAll = () =>
    Object.keys(rules)
      .map((key) => {
        touched[key] = true;
        return validateField(key);
      })
      .every(Boolean);

  // Validate on blur; once a field was touched, re-validate while typing
  const onBlur = (key) => {
    touched[key] = true;
    validateField(key);
  };

  const onInput = (key) => {
    if (touched[key]) validateField(key);
    if (["invalid", "error"].includes(status.value)) status.value = "idle";
  };

  // React to the stored value (not the input event) so validation never lags a keystroke
  Object.keys(rules).forEach((key) => watch(() => fields[key], () => onInput(key)));

  const reset = () => {
    Object.keys(fields).forEach((key) => (fields[key] = ""));
    Object.keys(touched).forEach((key) => (touched[key] = false));
    Object.keys(errorKeys).forEach((key) => (errorKeys[key] = ""));
  };

  const setFeedback = (key, params) => {
    feedbackState.value = { key, params };
  };

  const submit = async () => {
    if (isLoading.value) return; // no double submits

    // Honeypot: real users never see or fill this field
    if (fields.website) return;

    if (!validateAll()) {
      status.value = "invalid";
      setFeedback("contact.status.invalid");
      return;
    }

    const payload = {
      name: clean("name"),
      email: clean("email"),
      subject: clean("subject"),
      message: clean("message"),
    };

    // 1) A real form backend is configured → send and report the real result
    if (isContactServiceConfigured) {
      status.value = "loading";
      feedbackState.value = null;
      try {
        await sendContactMessage(payload);
        status.value = "success";
        setFeedback("contact.status.success", { name: payload.name });
        reset();
      } catch (error) {
        status.value = "error";
        const code = error.code ?? "network";
        // translate the reason at render time too, so it follows language changes
        feedbackState.value = {
          key: "contact.status.error",
          get params() {
            return { reason: t(`contact.reasons.${code}`, { status: error.status }) };
          },
        };
      }
      return;
    }

    // 2) No backend, but an email address is known → open Gmail compose in a new tab
    if (fallbackEmail) {
      window.open(buildComposeLink(fallbackEmail, payload), "_blank", "noopener");
      status.value = "mailto";
      setFeedback("contact.status.mailto", { email: fallbackEmail });
      return;
    }

    // 3) Nothing connected → say so honestly
    status.value = "unavailable";
    setFeedback("contact.status.unavailable");
  };

  return { fields, errors, touched, status, feedback, isLoading, onBlur, submit };
}
