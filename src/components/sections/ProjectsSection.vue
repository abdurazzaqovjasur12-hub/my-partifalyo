<script setup>
import SectionLabel from "../ui/SectionLabel.vue";
import ProjectCard from "../projects/ProjectCard.vue";
import AccentText from "../ui/AccentText.vue";
import { projects } from "../../data/projects.js";
import { t } from "../../i18n/index.js";
</script>

<template>
  <section id="projects" class="section projects" aria-labelledby="projects-title">
    <div class="section-bg projects__bg" aria-hidden="true"></div>

    <div class="container">
      <header class="projects__header">
        <div>
          <SectionLabel v-reveal>{{ t("projects.label") }}</SectionLabel>
          <h2 id="projects-title" v-reveal class="section-heading">
            <AccentText path="projects.heading" />
          </h2>
        </div>
        <p v-reveal class="projects__text">{{ t("projects.text") }}</p>
      </header>

      <div class="projects__grid">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.id"
          v-reveal:stagger="index"
          :project="project"
          :number="index + 1"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects__bg {
  background:
    radial-gradient(640px 420px at 100% 10%, rgba(var(--accent-rgb), 0.11), transparent 70%),
    radial-gradient(560px 400px at 0% 75%, rgba(var(--accent-rgb), 0.08), transparent 70%);
}

.projects__header {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 48px;
  align-items: end;
  margin-bottom: 60px;
}

.projects__text {
  justify-self: end;
  max-width: 380px;
  font-size: 1.08rem;
  line-height: 1.8;
  color: var(--text-muted);
  padding-left: 24px;
  border-left: 2px solid rgba(var(--accent-rgb), 0.35);
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

@media (max-width: 1024px) {
  .projects__header {
    grid-template-columns: 1fr;
    gap: 24px;
    margin-bottom: 44px;
  }

  .projects__text {
    justify-self: start;
    max-width: 560px;
  }

  .projects__grid {
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .projects__grid {
    grid-template-columns: 1fr;
  }

  .projects__text {
    font-size: 1rem;
    padding-left: 18px;
  }
}
</style>
