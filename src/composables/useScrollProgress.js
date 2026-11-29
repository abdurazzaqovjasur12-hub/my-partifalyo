import { ref, onMounted, onBeforeUnmount } from "vue";

/**
 * Scroll-linked progress (0 → 1) of an element passing a line in the viewport.
 * `anchor` is that line as a fraction of the viewport height (0.6 = 60% down).
 * Updates are batched with requestAnimationFrame and the listener is passive.
 */
export function useScrollProgress(targetRef, { anchor = 0.6 } = {}) {
  const progress = ref(0);
  const height = ref(0);
  let frame = 0;
  let resizeObserver;

  const measure = () => {
    frame = 0;
    const el = targetRef.value;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    height.value = rect.height;
    const passed = window.innerHeight * anchor - rect.top;
    progress.value = Math.min(1, Math.max(0, passed / rect.height));
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };

  onMounted(() => {
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(targetRef.value);
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    resizeObserver?.disconnect();
  });

  return { progress, height };
}
