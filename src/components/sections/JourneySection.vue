<script setup>
import SectionLabel from "../ui/SectionLabel.vue";
import JourneyTimeline from "../journey/JourneyTimeline.vue";
import AccentText from "../ui/AccentText.vue";
import { journeySteps } from "../../data/journey.js";
import { t } from "../../i18n/index.js";
</script>

<template>
  <section id="journey" class="section journey" aria-labelledby="journey-title">
    <div class="section-bg journey__bg" aria-hidden="true"></div>

    <div class="container">
      <header class="journey__header">
        <SectionLabel v-reveal>{{ t("journey.label") }}</SectionLabel>
        <h2 id="journey-title" v-reveal class="section-heading journey__title">
          <AccentText path="journey.heading" />
        </h2>
        <p v-reveal class="journey__text">{{ t("journey.text") }}</p>
      </header>

      <JourneyTimeline :steps="journeySteps" />
    </div>
  </section>
</template>

<style scoped>
.journey__bg {
  background:
    radial-gradient(520px 600px at 50% 30%, rgba(var(--accent-rgb), 0.09), transparent 70%),
    radial-gradient(480px 380px at 0% 90%, rgba(var(--accent-rgb), 0.07), transparent 70%),
    radial-gradient(480px 380px at 100% 60%, rgba(var(--accent-rgb), 0.06), transparent 70%);
}

.journey__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 720px;
  margin: 0 auto 72px;
}

.journey__title {
  margin-bottom: 18px;
}

.journey__text {
  max-width: 560px;
  font-size: 1.08rem;
  line-height: 1.8;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .journey__header {
    margin-bottom: 48px;
  }

  .journey__text {
    font-size: 1rem;
  }
}
</style>
