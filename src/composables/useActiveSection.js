import { ref, onMounted, onBeforeUnmount } from "vue";

/**
 * Tracks which section (by id) is currently in the middle of the viewport.
 * At the very bottom of the page the last section is always active, so a short
 * final section (e.g. Contact) still gets highlighted on tall screens.
 * Call it from a component that mounts after the sections exist (e.g. App.vue).
 */
export function useActiveSection(ids, { rootMargin = "-45% 0px -50% 0px" } = {}) {
  const activeId = ref(ids[0]);
  let observer;
  let lastIntersecting = ids[0];

  const isAtBottom = () =>
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  const update = () => {
    activeId.value = isAtBottom() ? ids[ids.length - 1] : lastIntersecting;
  };

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) lastIntersecting = entry.target.id;
        });
        update();
      },
      { rootMargin }
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    window.addEventListener("scroll", update, { passive: true });
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    window.removeEventListener("scroll", update);
  });

  return activeId;
}
