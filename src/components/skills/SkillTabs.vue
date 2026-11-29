<script setup>
import { ref, reactive, watch, nextTick, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  /** [{ id, label }] */
  tabs: { type: Array, required: true },
  /** id prefix so tab/panel ids are unique on the page */
  idPrefix: { type: String, default: "tabs" },
  /** id of the tabpanel these tabs control */
  panelId: { type: String, required: true },
  /** accessible name of the tab list */
  label: { type: String, default: "Tabs" },
});

const active = defineModel({ type: String, required: true });

const listEl = ref(null);
// filled by index via a function ref, so order always matches `tabs`
const tabEls = [];
const indicator = reactive({ x: 0, width: 0, ready: false });

const moveIndicator = () => {
  const index = props.tabs.findIndex((tab) => tab.id === active.value);
  const el = tabEls[index];
  if (!el) return;
  indicator.x = el.offsetLeft;
  indicator.width = el.offsetWidth;
  indicator.ready = true;
};

const select = (id) => {
  active.value = id;
};

// Arrow / Home / End keyboard support (WAI-ARIA tabs pattern)
const onKeydown = (event) => {
  const count = props.tabs.length;
  const current = props.tabs.findIndex((tab) => tab.id === active.value);
  const keys = {
    ArrowRight: (current + 1) % count,
    ArrowLeft: (current - 1 + count) % count,
    Home: 0,
    End: count - 1,
  };
  if (!(event.key in keys)) return;
  event.preventDefault();
  const next = keys[event.key];
  select(props.tabs[next].id);
  tabEls[next]?.focus();
};

watch(active, () => nextTick(moveIndicator));
// labels change width when the language changes
watch(
  () => props.tabs.map((tab) => tab.label).join("|"),
  () => nextTick(moveIndicator)
);

let resizeObserver;
onMounted(() => {
  moveIndicator();
  // re-measure when the layout or web font changes tab widths
  resizeObserver = new ResizeObserver(moveIndicator);
  resizeObserver.observe(listEl.value);
  document.fonts?.ready.then(moveIndicator);
});
onBeforeUnmount(() => resizeObserver?.disconnect());
</script>

<template>
  <div ref="listEl" class="tabs" role="tablist" :aria-label="label" @keydown="onKeydown">
    <span
      class="tabs__indicator"
      :class="{ 'tabs__indicator--ready': indicator.ready }"
      :style="{ transform: `translateX(${indicator.x}px)`, width: `${indicator.width}px` }"
      aria-hidden="true"
    ></span>
    <button
      v-for="(tab, index) in tabs"
      :id="`${idPrefix}-${tab.id}`"
      :key="tab.id"
      :ref="(el) => (tabEls[index] = el)"
      type="button"
      role="tab"
      class="tabs__tab"
      :class="{ 'tabs__tab--active': tab.id === active }"
      :aria-selected="tab.id === active"
      :aria-controls="panelId"
      :tabindex="tab.id === active ? 0 : -1"
      @click="select(tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped>
.tabs {
  position: relative;
  display: inline-flex;
  gap: 4px;
  padding: 5px;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  max-width: 100%;
}

.tabs__indicator {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 0;
  border-radius: 50px;
  background: linear-gradient(135deg, var(--accent), var(--blue));
  box-shadow: 0 0 22px rgba(var(--accent-rgb), 0.45);
  opacity: 0;
}

/* only animate after the first measurement, so it doesn't slide in from 0 */
.tabs__indicator--ready {
  opacity: 1;
  transition: transform 0.45s var(--ease-out), width 0.45s var(--ease-out);
}

.tabs__tab {
  position: relative;
  z-index: 1;
  padding: 10px 22px;
  border: none;
  border-radius: 50px;
  background: none;
  font: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.3s ease;
}

.tabs__tab:hover {
  color: #fff;
}

.tabs__tab--active {
  color: #fff;
}

.tabs__tab:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .tabs {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(255, 255, 255, 0.04);
  }

}

/* Comfortable touch targets on phones and touch tablets */
@media (max-width: 768px), (pointer: coarse) {
  .tabs__tab {
    min-height: 44px;
  }
}

@media (max-width: 480px) {
  .tabs {
    display: flex;
    width: 100%;
  }

  .tabs__tab {
    flex: 1;
    padding: 10px 6px;
    font-size: 0.84rem;
  }
}
</style>
