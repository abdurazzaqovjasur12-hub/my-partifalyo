import { ref, onMounted, onBeforeUnmount } from "vue";

/** Returns a ref that is true once the page is scrolled past `offset` pixels. */
export function useScrolled(offset = 40) {
  const isScrolled = ref(false);

  const update = () => {
    isScrolled.value = window.scrollY > offset;
  };

  onMounted(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
  });

  onBeforeUnmount(() => window.removeEventListener("scroll", update));

  return isScrolled;
}
