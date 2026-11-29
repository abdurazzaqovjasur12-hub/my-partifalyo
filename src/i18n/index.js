import { ref, watch } from "vue";
import en from "./locales/en.js";
import uz from "./locales/uz.js";
import ru from "./locales/ru.js";

/**
 * Tiny i18n layer (no external dependency).
 *   t("hero.text")                → translated string for the current locale
 *   t("contact.errors.messageShort", { min: 10 }) → with {placeholders}
 *   tm("journey.steps.beginning") → raw value (object/array)
 *   localized(value)              → value may be a string or { en, uz, ru }
 * Missing keys fall back to English, then to the key itself.
 */
export const LOCALES = [
  { code: "uz", label: "UZ", name: "O'zbekcha" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "en", label: "EN", name: "English" },
];

const DEFAULT_LOCALE = "en";
const STORAGE_KEY = "portfolio-locale";
const messages = { en, uz, ru };
const isSupported = (code) => Object.hasOwn(messages, code);

function detectLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && isSupported(saved)) return saved;
  } catch {
    /* storage unavailable (private mode) */
  }
  const preferred = (navigator.languages ?? [navigator.language])
    .map((lang) => String(lang).slice(0, 2).toLowerCase())
    .find(isSupported);
  return preferred ?? DEFAULT_LOCALE;
}

export const locale = ref(detectLocale());

const lookup = (source, path) =>
  path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), source);

export function tm(path) {
  return lookup(messages[locale.value], path) ?? lookup(messages[DEFAULT_LOCALE], path);
}

export function t(path, params) {
  const value = tm(path);
  if (typeof value !== "string") return path;
  return params ? value.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`) : value;
}

/** For data fields that may be plain strings or per-language objects */
export function localized(value) {
  if (value == null || typeof value === "string") return value ?? "";
  return value[locale.value] ?? value[DEFAULT_LOCALE] ?? "";
}

export function setLocale(code) {
  if (isSupported(code)) locale.value = code;
}

// Keep <html lang>, the page title and the meta description in sync
watch(
  locale,
  (code) => {
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = code;
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description"));
  },
  { immediate: true }
);
