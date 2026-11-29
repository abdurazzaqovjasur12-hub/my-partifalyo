<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from "vue";
import AppLogo from "../ui/AppLogo.vue";
import LanguageSwitcher from "../ui/LanguageSwitcher.vue";
import { useScrolled } from "../../composables/useScrolled.js";
import { t } from "../../i18n/index.js";

defineProps({
  links: { type: Array, required: true },
  activeId: { type: String, default: "" },
});

const isScrolled = useScrolled(40);
const isMenuOpen = ref(false);
const burgerEl = ref(null);
const navEl = ref(null);

const openMenu = () => (isMenuOpen.value = true);
const closeMenu = ({ restoreFocus = false } = {}) => {
  if (!isMenuOpen.value) return;
  isMenuOpen.value = false;
  if (restoreFocus) burgerEl.value?.focus();
};
const toggleMenu = () => (isMenuOpen.value ? closeMenu() : openMenu());

// Lock page scroll while the mobile menu is open; move focus into it
watch(isMenuOpen, async (open) => {
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open) {
    await nextTick();
    navEl.value?.querySelector("a")?.focus({ preventScroll: true });
  }
});

const onKeydown = (event) => {
  if (event.key === "Escape") closeMenu({ restoreFocus: true });
};

// Close the drawer if the viewport grows to desktop size
// must match the drawer breakpoint in the styles below
const desktopQuery = window.matchMedia("(min-width: 961px)");
const onViewportChange = (event) => {
  if (event.matches) closeMenu();
};

onMounted(() => {
  document.addEventListener("keydown", onKeydown);
  desktopQuery.addEventListener("change", onViewportChange);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  desktopQuery.removeEventListener("change", onViewportChange);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled || isMenuOpen }">
    <div class="container header__inner">
      <AppLogo @click="closeMenu()" />

      <div class="header__actions">
        <nav id="main-nav" ref="navEl" class="nav" :class="{ open: isMenuOpen }" :aria-label="t('header.mainNav')">
          <ul class="nav__list">
            <li v-for="link in links" :key="link.id">
              <a
                :href="`#${link.id}`"
                class="nav__link"
                :class="{ active: activeId === link.id }"
                :aria-current="activeId === link.id ? 'true' : undefined"
                @click="closeMenu()"
              >
                {{ t(link.labelKey) }}
              </a>
            </li>
          </ul>
        </nav>

        <LanguageSwitcher />

        <button
          ref="burgerEl"
          type="button"
          class="burger"
          :class="{ open: isMenuOpen }"
          :aria-label="isMenuOpen ? t('header.closeMenu') : t('header.openMenu')"
          :aria-expanded="isMenuOpen"
          aria-controls="main-nav"
          @click="toggleMenu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <Transition name="backdrop">
      <div v-if="isMenuOpen" class="nav-backdrop" aria-hidden="true" @click="closeMenu()"></div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--header-h);
  z-index: 100;
  transition: background 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease;
}

.header--scrolled {
  background: rgba(3, 5, 13, 0.78);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 rgba(var(--accent-rgb), 0.15);
}

.header__inner {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.2vw, 32px);
}

.nav__list {
  display: flex;
  gap: clamp(16px, 2.2vw, 34px);
}

.nav__link {
  position: relative;
  padding: 6px 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: color 0.3s ease;
}

.nav__link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
  box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.7);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.35s var(--ease-out);
}

.nav__link:hover,
.nav__link.active {
  color: #fff;
}

.nav__link:hover::after,
.nav__link.active::after {
  transform: scaleX(1);
}

.nav__link:focus-visible {
  outline-offset: 4px;
  border-radius: 6px;
}

/* 44×44 touch target */
.burger {
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 44px;
  height: 44px;
  margin-right: -8px;
  background: none;
  border: none;
  border-radius: 12px;
  cursor: pointer;
}

.burger span {
  width: 26px;
  height: 2px;
  background: #fff;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.burger.open span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.burger.open span:nth-child(2) {
  opacity: 0;
}

.burger.open span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

.nav-backdrop {
  display: none;
}

/* Drawer menu below 960px — long nav labels (e.g. Uzbek) need the room on tablets */
@media (max-width: 960px) {
  /* A single fixed blurred bar is costly while scrolling on low-end phones */
  .header--scrolled {
    background: rgba(3, 5, 13, 0.94);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .burger {
    display: flex;
  }

  .header__actions {
    gap: 10px;
  }

  .nav {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(80%, 320px);
    padding: calc(var(--header-h) + 24px) 32px 32px;
    background: rgba(6, 8, 18, 0.98);
    border-left: 1px solid rgba(var(--accent-rgb), 0.15);
    box-shadow: -20px 0 50px rgba(0, 0, 0, 0.5);
    transform: translateX(100%);
    visibility: hidden; /* keeps hidden links out of the keyboard tab order */
    transition: transform 0.35s var(--ease-out), visibility 0s linear 0.35s;
  }

  .nav.open {
    transform: translateX(0);
    visibility: visible;
    transition: transform 0.35s var(--ease-out), visibility 0s;
  }

  .nav__list {
    flex-direction: column;
    gap: 8px;
  }

  .nav__link {
    display: block;
    padding: 12px 0;
    font-size: 1.15rem;
  }

  .nav__link::after {
    bottom: 6px;
    width: 28px;
  }

  .nav-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 1;
    background: rgba(0, 0, 0, 0.55);
  }

  .backdrop-enter-active,
  .backdrop-leave-active {
    transition: opacity 0.3s ease;
  }

  .backdrop-enter-from,
  .backdrop-leave-to {
    opacity: 0;
  }
}
</style>
