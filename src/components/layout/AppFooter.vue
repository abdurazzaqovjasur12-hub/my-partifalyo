<script setup>
import AppLogo from "../ui/AppLogo.vue";
import BaseIcon from "../ui/BaseIcon.vue";
import TechIcon from "../ui/TechIcon.vue";
import { navLinks } from "../../data/navigation.js";
import { contactLinks } from "../../data/contact.js";
import { t } from "../../i18n/index.js";

const year = new Date().getFullYear();
const socials = ["github", "telegram", "email"].map((id) => ({ id, ...contactLinks[id] }));

const scrollToTop = () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
};
</script>

<template>
  <footer class="footer">
    <div class="footer__glow" aria-hidden="true"></div>

    <div class="container">
      <div class="footer__grid">
        <div v-reveal class="footer__brand">
          <AppLogo :size="46" />
          <p class="footer__name">Jasur Abdurazzaqov</p>
          <p class="footer__role">{{ t("footer.role") }}</p>
        </div>

        <nav v-reveal="0.08" class="footer__col" :aria-label="t('footer.navLabel')">
          <h2 class="footer__heading">{{ t("footer.navigation") }}</h2>
          <ul class="footer__links">
            <li v-for="link in navLinks" :key="link.id">
              <a :href="`#${link.id}`" class="footer__link">{{ t(link.labelKey) }}</a>
            </li>
          </ul>
        </nav>

        <div v-reveal="0.16" class="footer__col">
          <h2 class="footer__heading">{{ t("footer.connect") }}</h2>
          <ul class="footer__socials">
            <li v-for="social in socials" :key="social.id">
              <a
                v-if="social.href"
                :href="social.href"
                class="footer__social"
                :aria-label="social.external ? `${t(social.labelKey)} ${t('common.newTab')}` : t(social.labelKey)"
                :title="t(social.labelKey)"
                v-bind="social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}"
              >
                <BaseIcon v-if="typeof social.icon === 'string'" :name="social.icon" :size="20" />
                <TechIcon v-else :icon="social.icon" :size="19" />
              </a>
              <span
                v-else
                class="footer__social footer__social--disabled"
                role="img"
                :aria-label="`${t(social.labelKey)} — ${t('footer.comingSoon')}`"
                :title="`${t(social.labelKey)} — ${t('footer.comingSoon')}`"
              >
                <BaseIcon v-if="typeof social.icon === 'string'" :name="social.icon" :size="20" />
                <TechIcon v-else :icon="social.icon" :size="19" />
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="footer__copy">© {{ year }} Jasur Abdurazzaqov. {{ t("footer.rights") }}</p>

        <button type="button" class="footer__top" @click="scrollToTop">
          <span>{{ t("footer.backToTop") }}</span>
          <span class="footer__top-icon" aria-hidden="true">
            <BaseIcon name="arrowUp" :size="18" />
          </span>
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 80px 0 32px;
  background: var(--bg-deep);
}

/* Glowing top edge + soft light from below */
.footer::before {
  content: "";
  position: absolute;
  top: 0;
  left: 8%;
  right: 8%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.6), transparent);
  box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.6);
}

.footer__glow {
  position: absolute;
  left: 50%;
  bottom: -260px;
  z-index: -1;
  width: 900px;
  height: 420px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, rgba(var(--accent-rgb), 0.14), transparent 70%);
  pointer-events: none;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 48px;
  padding-bottom: 56px;
}

.footer__name {
  margin-top: 20px;
  font-size: 1.15rem;
  font-weight: 700;
}

.footer__role {
  margin-top: 4px;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.footer__heading {
  margin-bottom: 18px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent);
}

.footer__links {
  display: grid;
  grid-template-columns: repeat(2, max-content);
  gap: 10px 36px;
}

.footer__link {
  position: relative;
  display: inline-block;
  padding: 2px 0;
  font-size: 0.95rem;
  color: var(--text-muted);
  transition: color 0.3s ease, transform 0.3s var(--ease-out);
}

.footer__link:hover {
  color: #fff;
  transform: translateX(3px);
}

.footer__socials {
  display: flex;
  gap: 12px;
}

.footer__social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  color: #dbe2ff;
  background: rgba(var(--accent-rgb), 0.08);
  border: 1px solid rgba(var(--accent-rgb), 0.22);
  transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease,
    transform 0.3s var(--ease-out);
}

a.footer__social:hover {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 0 24px rgba(var(--accent-rgb), 0.55);
  transform: translateY(-3px);
}

.footer__social--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 26px;
  border-top: 1px solid rgba(var(--accent-rgb), 0.12);
}

.footer__copy {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.footer__top {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0;
  border: none;
  background: none;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.3s ease;
}

.footer__top-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: #fff;
  background: linear-gradient(135deg, var(--accent), var(--blue));
  box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.4);
  transition: transform 0.35s var(--ease-out), box-shadow 0.35s ease;
}

.footer__top:hover {
  color: #fff;
}

.footer__top:hover .footer__top-icon {
  transform: translateY(-4px);
  box-shadow: 0 0 30px rgba(var(--accent-rgb), 0.7);
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .footer {
    padding: 64px 0 28px;
  }

  .footer__grid {
    grid-template-columns: 1fr;
    gap: 36px;
    padding-bottom: 40px;
  }

  .footer__links {
    gap: 6px 36px;
  }

  .footer__link {
    padding: 8px 0; /* larger touch targets */
  }

  .footer__bottom {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
}

@media (hover: none) {
  .footer__link:hover,
  a.footer__social:hover,
  .footer__top:hover .footer__top-icon {
    transform: none;
  }
}
</style>
