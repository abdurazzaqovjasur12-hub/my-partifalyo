<script setup>
import BaseButton from "../ui/BaseButton.vue";
import { t } from "../../i18n/index.js";
// Imported through Vite so the built paths are always correct (incl. GitHub Pages).
// WebP versions are ~50% smaller; the original JPG is the fallback.
import portraitJpg from "../../../img/photo_2026-11-28_22-59-13.jpg";
import portraitWebp1193 from "../../../img/portrait-1193.webp";
import portraitWebp760 from "../../../img/portrait-760.webp";

const webpSrcset = `${portraitWebp760} 760w, ${portraitWebp1193} 1193w`;
// The portrait is cropped with object-fit: cover, so its rendered width can exceed the box width
const sizes = "(max-width: 768px) 145vw, (max-width: 1024px) 80vw, 66vw";
</script>

<template>
  <section id="home" class="hero">
    <!-- Portrait: main background visual of the Hero -->
    <div class="hero__visual" aria-hidden="true">
      <picture>
        <source type="image/webp" :srcset="webpSrcset" :sizes="sizes" />
        <img
          class="hero__portrait"
          :src="portraitJpg"
          alt=""
          width="1193"
          height="1280"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
      <div class="hero__glow"></div>
    </div>
    <!-- Dark gradient overlay keeps the left-side text readable -->
    <div class="hero__overlay" aria-hidden="true"></div>

    <div class="container hero__content">
      <p v-reveal="0.15" class="hero__tag">{{ t("hero.tag") }}</p>
      <h1 v-reveal="0.27" class="hero__title">
        {{ t("hero.greeting") }} <span class="accent">Jasur Abdurazzaqov</span><br />
        {{ t("hero.role") }}
      </h1>
      <p v-reveal="0.39" class="hero__text">{{ t("hero.text") }}</p>
      <div v-reveal="0.51" class="hero__buttons">
        <BaseButton href="#projects">{{ t("hero.viewProjects") }}</BaseButton>
        <BaseButton href="#contact" variant="ghost">{{ t("hero.contactMe") }}</BaseButton>
      </div>
    </div>

    <a href="#about" class="hero__scroll" :aria-label="t('hero.scroll')"><span></span></a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--bg);
  isolation: isolate; /* keeps the negative z-index layers inside the hero */
}

/* Portrait container: right / center of the hero */
.hero__visual {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(64%, 1040px);
  z-index: -2;
  /* soft blend of the portrait's left edge into the page background */
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 30%);
  mask-image: linear-gradient(to right, transparent 0%, #000 30%);
}

.hero__visual picture {
  display: contents;
}

.hero__portrait {
  width: 100%;
  height: 100%;
  object-fit: cover; /* fills the area without distortion */
  object-position: 50% 22%; /* keeps the face in frame */
  animation: heroZoom 2.4s var(--ease-out) both;
}

/* Subtle blue neon glow that matches the photo's lighting */
.hero__glow {
  position: absolute;
  inset: 8% 8% 12% 18%;
  background: radial-gradient(ellipse at 50% 42%, rgba(var(--accent-rgb), 0.32) 0%, transparent 65%);
  filter: blur(40px);
  mix-blend-mode: screen;
  pointer-events: none;
  animation: glowPulse 6s ease-in-out infinite;
}

/* Dark gradient overlay for readable text on the left */
.hero__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(90deg,
      rgba(3, 5, 13, 0.96) 0%,
      rgba(3, 5, 13, 0.85) 30%,
      rgba(3, 5, 13, 0.35) 52%,
      rgba(3, 5, 13, 0) 72%),
    linear-gradient(to top, var(--bg) 0%, rgba(3, 5, 13, 0) 22%),
    linear-gradient(to bottom, rgba(3, 5, 13, 0.55) 0%, rgba(3, 5, 13, 0) 16%);
}

.hero__content {
  position: relative;
  padding-top: var(--header-h);
}

.hero__content > * {
  max-width: 580px;
}

.hero__content > .hero__title {
  max-width: 720px;
}

.hero__tag {
  display: inline-block;
  padding: 6px 16px;
  margin-bottom: 20px;
  border: 1px solid rgba(var(--accent-rgb), 0.4);
  border-radius: 50px;
  background: rgba(var(--accent-rgb), 0.1);
  color: var(--accent);
  font-size: 0.9rem;
  backdrop-filter: blur(4px);
}

.hero__title {
  font-size: clamp(2.2rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 20px;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.6);
}

.hero__text {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 36px;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.7);
}

.hero__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.hero__scroll {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  width: 26px;
  height: 42px;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 20px;
}

.hero__scroll span {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 4px;
  height: 8px;
  margin-left: -2px;
  border-radius: 2px;
  background: var(--accent);
  animation: scrollDot 1.8s ease-in-out infinite;
}

.hero__scroll:hover {
  border-color: var(--accent);
}

@keyframes heroZoom {
  from { transform: scale(1.08); opacity: 0; }
  to   { transform: scale(1);    opacity: 1; }
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.55; }
  50%      { opacity: 0.9; }
}

@keyframes scrollDot {
  0%   { transform: translateY(0);    opacity: 1; }
  100% { transform: translateY(14px); opacity: 0; }
}

/* Tablets (landscape) */
@media (max-width: 1024px) {
  .hero__visual {
    width: 78%;
  }

  .hero__overlay {
    background:
      linear-gradient(90deg,
        rgba(3, 5, 13, 0.96) 0%,
        rgba(3, 5, 13, 0.85) 38%,
        rgba(3, 5, 13, 0.4) 62%,
        rgba(3, 5, 13, 0) 82%),
      linear-gradient(to top, var(--bg) 0%, rgba(3, 5, 13, 0) 22%),
      linear-gradient(to bottom, rgba(3, 5, 13, 0.55) 0%, rgba(3, 5, 13, 0) 16%);
  }
}

/* Phones + portrait tablets: portrait on top (face visible), text below it */
@media (max-width: 768px), (max-width: 1024px) and (orientation: portrait) {
  .hero {
    align-items: flex-end;
  }

  .hero__visual {
    top: 0;
    right: 0;
    bottom: auto;
    left: 0;
    width: 100%;
    height: 70vh;
    height: 70svh;
    -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
  }

  .hero__portrait {
    object-position: 50% 15%;
  }

  /* Low-end phones: a static glow — no blur filter, blend mode or infinite pulse */
  .hero__glow {
    inset: 5% 5% 25% 5%;
    filter: none;
    mix-blend-mode: normal;
    opacity: 0.5;
    animation: none;
  }

  .hero__tag {
    backdrop-filter: none;
  }

  .hero__overlay {
    background:
      linear-gradient(to top,
        var(--bg) 0%,
        rgba(3, 5, 13, 0.92) 30%,
        rgba(3, 5, 13, 0.55) 48%,
        rgba(3, 5, 13, 0) 66%),
      linear-gradient(to bottom, rgba(3, 5, 13, 0.6) 0%, rgba(3, 5, 13, 0) 14%);
  }

  .hero__content {
    /* push text below the face so the portrait never covers the buttons */
    padding-top: 50vh;
    padding-top: 50svh;
    padding-bottom: 90px;
  }

  .hero__text {
    font-size: 1rem;
    margin-bottom: 28px;
  }
}

@media (max-width: 420px) {
  .hero__title {
    font-size: 2rem;
  }

  .hero__buttons .btn {
    flex: 1 1 100%;
  }

  .hero__content {
    padding-top: 46vh;
    padding-top: 46svh;
  }
}

/* Short landscape phones: keep the portrait to the side instead of on top */
@media (max-width: 900px) and (max-height: 500px) and (orientation: landscape) {
  .hero {
    align-items: center;
  }

  .hero__visual {
    left: auto;
    bottom: 0;
    width: 60%;
    height: 100%;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 35%);
    mask-image: linear-gradient(to right, transparent 0%, #000 35%);
  }

  .hero__overlay {
    background: linear-gradient(90deg, rgba(3, 5, 13, 0.95) 0%, rgba(3, 5, 13, 0.75) 45%, rgba(3, 5, 13, 0) 75%);
  }

  .hero__content {
    padding-top: calc(var(--header-h) + 10px);
    padding-bottom: 40px;
  }

  .hero__content > *,
  .hero__content > .hero__title {
    max-width: 55%;
  }

  .hero__scroll {
    display: none;
  }
}
</style>
