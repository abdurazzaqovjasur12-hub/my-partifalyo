<script setup>
import SectionLabel from "../ui/SectionLabel.vue";
import ContactCard from "../contact/ContactCard.vue";
import ContactForm from "../contact/ContactForm.vue";
import AccentText from "../ui/AccentText.vue";
import { contactDetails, contactLinks } from "../../data/contact.js";
import { t } from "../../i18n/index.js";

const email = contactDetails.email;
const cards = ["email", "github", "telegram", "location"].map((id) => ({ id, ...contactLinks[id] }));
</script>

<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="section-bg contact__bg" aria-hidden="true"></div>

    <div class="container contact__layout">
      <div class="contact__info">
        <SectionLabel v-reveal>{{ t("contact.label") }}</SectionLabel>
        <h2 id="contact-title" v-reveal class="section-heading contact__title">
          <AccentText path="contact.heading" />
        </h2>
        <p v-reveal class="contact__text">{{ t("contact.text") }}</p>

        <div class="contact__cards">
          <ContactCard
            v-for="(card, index) in cards"
            :key="card.id"
            v-reveal:stagger="index"
            :label="t(card.labelKey)"
            :icon="card.icon"
            :value="card.value"
            :href="card.href"
            :external="card.external"
          />
        </div>
      </div>

      <div v-reveal="0.15" class="contact__panel glass">
        <h3 class="contact__panel-title">{{ t("contact.panelTitle") }}</h3>
        <ContactForm :fallback-email="email" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact__bg {
  background:
    radial-gradient(620px 480px at 85% 40%, rgba(var(--accent-rgb), 0.13), transparent 70%),
    radial-gradient(520px 400px at 5% 15%, rgba(var(--accent-rgb), 0.08), transparent 70%);
}

.contact__layout {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 56px;
  align-items: start;
}

.contact__title {
  margin-bottom: 18px;
}

.contact__text {
  max-width: 460px;
  font-size: 1.08rem;
  line-height: 1.8;
  color: var(--text-muted);
  margin-bottom: 40px;
}

.contact__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

/* Glass form panel with a soft neon edge */
.contact__panel {
  position: relative;
  padding: 36px;
  border-radius: 26px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35), 0 0 60px rgba(var(--accent-rgb), 0.08);
}

.contact__panel::before {
  content: "";
  position: absolute;
  top: -1px;
  left: 15%;
  right: 15%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.95), transparent);
  box-shadow: 0 0 12px rgba(var(--accent-rgb), 0.8);
}

.contact__panel-title {
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 24px;
}

@media (max-width: 1024px) {
  .contact__layout {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .contact__text {
    max-width: 600px;
  }
}

@media (max-width: 768px) {
  .contact__text {
    font-size: 1rem;
    margin-bottom: 30px;
  }

  .contact__panel {
    padding: 26px 20px;
    border-radius: 20px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  }
}

@media (max-width: 560px) {
  .contact__cards {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
