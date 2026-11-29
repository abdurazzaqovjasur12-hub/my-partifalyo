<script setup>
import SectionLabel from "../ui/SectionLabel.vue";
import BaseIcon from "../ui/BaseIcon.vue";
import AboutCard from "../about/AboutCard.vue";
import AccentText from "../ui/AccentText.vue";
import { aboutCards, focusAreas } from "../../data/about.js";
import { t } from "../../i18n/index.js";
</script>

<template>
  <section id="about" class="section about" aria-labelledby="about-title">
    <div class="section-bg about__bg" aria-hidden="true"></div>

    <div class="container">
      <div class="about__intro">
        <div>
          <SectionLabel v-reveal>{{ t("about.label") }}</SectionLabel>
          <h2 id="about-title" v-reveal class="section-heading">
            <AccentText path="about.heading" />
          </h2>
        </div>
        <p v-reveal class="about__text">
          {{ t("about.text.before") }}<strong>Jasur Abdurazzaqov</strong>{{ t("about.text.after") }}
        </p>
      </div>

      <ul class="about__cards">
        <AboutCard
          v-for="(card, index) in aboutCards"
          :key="card.id"
          v-reveal:stagger="index"
          :icon="card.icon"
          :title="t(`about.cards.${card.id}.title`)"
          :text="t(`about.cards.${card.id}.text`)"
        />
      </ul>

      <ul v-reveal class="about__focus glass" :aria-label="t('about.focusLabel')">
        <li v-for="area in focusAreas" :key="area.id" class="about__focus-item">
          <span class="about__focus-icon">
            <BaseIcon :name="area.icon" :size="22" />
          </span>
          <span>{{ t(`about.focus.${area.id}`) }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Ambient blue lighting + faint grid, blended from the hero's background */
.about__bg {
  background:
    linear-gradient(to bottom, var(--bg) 0%, rgba(8, 9, 13, 0) 160px),
    radial-gradient(600px 420px at 88% 18%, rgba(var(--accent-rgb), 0.14), transparent 70%),
    radial-gradient(520px 380px at 6% 92%, rgba(var(--accent-rgb), 0.1), transparent 70%);
}

.about__bg::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(var(--accent-rgb), 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(var(--accent-rgb), 0.05) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 0%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 0%, transparent 75%);
}

.about__intro {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 64px;
  align-items: end;
  margin-bottom: 64px;
}

.about__text {
  font-size: 1.08rem;
  line-height: 1.85;
  color: var(--text-muted);
  padding-left: 28px;
  border-left: 2px solid rgba(var(--accent-rgb), 0.35);
}

.about__text strong {
  color: #fff;
  font-weight: 600;
}

.about__cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

/* Focus areas strip */
.about__focus {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 32px;
  border-radius: 20px;
}

.about__focus-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 26px 20px;
  font-weight: 500;
  color: #fff;
}

.about__focus-item + .about__focus-item {
  border-left: 1px solid rgba(var(--accent-rgb), 0.15);
}

.about__focus-icon {
  display: inline-flex;
  color: var(--accent);
  filter: drop-shadow(0 0 8px rgba(var(--accent-rgb), 0.6));
}

@media (max-width: 1024px) {
  .about__intro {
    grid-template-columns: 1fr;
    gap: 28px;
    margin-bottom: 48px;
  }

  .about__text {
    max-width: 720px;
  }

  .about__cards {
    gap: 18px;
  }

  .about__focus-item {
    flex-direction: column;
    gap: 10px;
    text-align: center;
    padding: 22px 14px;
  }
}

@media (max-width: 768px) {
  .about__bg::after {
    background-size: 44px 44px;
  }
}

@media (max-width: 720px) {
  .about__cards,
  .about__focus {
    grid-template-columns: 1fr;
  }

  .about__focus-item {
    flex-direction: row;
    justify-content: flex-start;
    text-align: left;
    padding: 18px 24px;
  }

  .about__focus-item + .about__focus-item {
    border-left: none;
    border-top: 1px solid rgba(var(--accent-rgb), 0.15);
  }

  .about__text {
    padding-left: 20px;
    font-size: 1rem;
  }
}
</style>
