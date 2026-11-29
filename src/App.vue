<script setup>
import AppHeader from "./components/layout/AppHeader.vue";
import AppFooter from "./components/layout/AppFooter.vue";
import HeroSection from "./components/sections/HeroSection.vue";
import AboutSection from "./components/sections/AboutSection.vue";
import SkillsSection from "./components/sections/SkillsSection.vue";
import ProjectsSection from "./components/sections/ProjectsSection.vue";
import JourneySection from "./components/sections/JourneySection.vue";
import ContactSection from "./components/sections/ContactSection.vue";
import { navLinks } from "./data/navigation.js";
import { useActiveSection } from "./composables/useActiveSection.js";
import { t } from "./i18n/index.js";

// App mounts after all sections, so their ids exist when the observer starts
const activeId = useActiveSection(navLinks.map((link) => link.id));
</script>

<template>
  <a class="skip-link" href="#about">{{ t("header.skip") }}</a>

  <AppHeader :links="navLinks" :active-id="activeId" />

  <main id="main">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <JourneySection />
    <ContactSection />
  </main>

  <AppFooter />
</template>
