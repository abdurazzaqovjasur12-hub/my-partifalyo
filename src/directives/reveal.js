/**
 * v-reveal — fades an element in when it scrolls into view.
 *
 *   v-reveal                 → no delay
 *   v-reveal="0.3"           → 0.3s delay
 *   v-reveal:stagger="index" → index × step delay (smaller step on mobile)
 */
const SMALL_SCREEN = "(max-width: 768px)";
const STAGGER_STEP = { desktop: 0.14, mobile: 0.08 };

let observer = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  return observer;
}

function getDelay({ arg, value }) {
  if (value == null) return 0;
  if (arg === "stagger") {
    const step = window.matchMedia(SMALL_SCREEN).matches ? STAGGER_STEP.mobile : STAGGER_STEP.desktop;
    return Number(value) * step;
  }
  return Number(value) || 0;
}

export const vReveal = {
  beforeMount(el, binding) {
    // Without IntersectionObserver the element simply stays visible
    if (!("IntersectionObserver" in window)) return;

    el.classList.add("reveal");

    const delay = getDelay(binding);
    if (delay > 0) {
      el.style.transitionDelay = `${delay}s`;
      // Once revealed, drop the delay so hover effects respond instantly
      el._revealCleanup = (event) => {
        if (event.target !== el) return;
        el.style.transitionDelay = "";
        el.removeEventListener("transitionend", el._revealCleanup);
      };
      el.addEventListener("transitionend", el._revealCleanup);
    }
  },

  mounted(el) {
    if (el.classList.contains("reveal")) getObserver().observe(el);
  },

  unmounted(el) {
    observer?.unobserve(el);
    if (el._revealCleanup) el.removeEventListener("transitionend", el._revealCleanup);
  },
};
