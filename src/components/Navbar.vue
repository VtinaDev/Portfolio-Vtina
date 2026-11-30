<template>
  <nav class="navbar" :class="{ 'navbar--hero': route.name === 'Home' }">
    <!-- Logo -->
    <router-link to="/" class="logo-container">
      <img :src="logo" alt="Tina" class="logo" />
    </router-link>

    <div class="section-links" aria-label="Secciones del portfolio">
      <template v-if="route.name === 'Home'">
        <details ref="aboutMenu" class="contact-menu about-menu" @keydown.esc="closeAboutMenu">
          <summary>Sobre mí <span class="contact-menu__chevron" aria-hidden="true">⌄</span></summary>
          <div class="nav-socials" aria-label="Sobre mí y mi trabajo" @click="closeAboutMenu">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#areas-qa">Áreas QA</a>
            <a href="#process-title">Cómo trabajo</a>
            <a href="#evidence-title">Evidencias</a>
          </div>
        </details>
        <a href="#projects-title">Proyectos</a>
      </template>

    <router-link :to="{ path: '/', hash: '#contact-form' }">Contacto</router-link>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref } from 'vue'
import logo from '../assets/mascot/logo.webp'
const route = useRoute()
const aboutMenu = ref(null)
function closeAboutMenu(event) {
  if (event.type === 'click' && !event.target.closest('a')) return
  if (aboutMenu.value) aboutMenu.value.open = false
  if (event.type === 'keydown') aboutMenu.value?.querySelector('summary')?.focus()
}
</script>

<style scoped>
.navbar {
  --nav-tech-orange: var(--brand-wine);
  --menu-surface: rgba(255, 255, 255, .84);
  --menu-ink: var(--brand-wine);
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: transparent;
  color: rgb(97, 97, 97);
}

.navbar--hero {
  --nav-tech-orange: #fff;
  --menu-surface: rgba(255, 255, 255, .16);
  --menu-ink: #fff;
  position: absolute !important;
  inset: 0 0 auto;
  z-index: 10;
  background: transparent !important;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.logo { width: 2.9rem; height: auto; border-radius: 0; object-fit: contain; box-shadow: none; }
.section-links { display: flex; flex-wrap: wrap; justify-content: center; gap: .15rem; padding: .22rem; }
.section-links a { margin: 0; border-radius: 999px; padding: .45rem .7rem; color: #fff; font-size: .82rem; font-weight: 700; white-space: nowrap; }
.section-links a:hover { background: rgba(255,255,255,.2); color: #fff; text-decoration: none; }
.section-links a:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
@media (max-width: 950px) { .navbar { flex-wrap: wrap; } .section-links { order: 3; flex-basis: 100%; margin-top: .65rem; } }
@media (max-width: 420px) { .section-links { gap: 0; } .section-links a { padding: .4rem .42rem; font-size: .72rem; } }

.nav-socials { display: flex; align-items: center; justify-content: flex-end; gap: .5rem; }
.nav-socials a { display: inline-flex; align-items: center; gap: .38rem; min-height: 2.15rem; border: 1px solid color-mix(in srgb, var(--menu-ink) 44%, transparent); border-radius: 999px; padding: .35rem .62rem; background: var(--menu-surface); box-shadow: inset 0 1px 0 rgba(255,255,255,.48); color: var(--menu-ink); font-size: .72rem; font-weight: 750; letter-spacing: .01em; transition: transform .24s ease, background .24s ease, box-shadow .24s ease; }
.nav-socials svg { width: 1rem; height: 1rem; fill: currentColor; }
.nav-socials a:hover, .nav-socials a:focus-visible { border-color: var(--brand-orange); background: linear-gradient(145deg, rgba(230,71,21,.64), rgba(230,71,21,.18)); box-shadow: inset 0 1px 0 rgba(255,231,207,.82), 0 0 .8rem rgba(230,71,21,.78), 0 .45rem 1rem rgba(230,71,21,.32); color: #fff; transform: translateY(-.16rem) scale(1.08); }
.nav-socials a:focus-visible { outline: 3px solid var(--brand-magenta); outline-offset: 3px; }

.nav-links {
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  flex-wrap: nowrap;
  min-width: 0;
  justify-content: flex-end;
  gap: .35rem;
}

.nav-links a {
  border-radius: 999px;
  margin-left: 0;
  padding: .5rem .72rem;
  text-decoration: none;
  font-size: .96rem;
  font-weight: 700;
  color: var(--menu-ink);
  background: none;
  white-space: nowrap;
  -webkit-text-fill-color: currentColor;
  transition: background .2s ease, color .2s ease;
}

.nav-links a.router-link-active {
  border-bottom: 0;
  background: rgba(255, 255, 255, .24);
  color: var(--menu-ink);
}

.nav-links a:hover {
  background: rgba(255, 255, 255, .16);
}

.nav-links a:focus-visible { outline: 3px solid var(--brand-magenta); outline-offset: 3px; }

@media (max-width: 680px) {
  .navbar { position: relative; align-items: center; gap: .75rem; padding: .9rem 1.25rem; }
  .nav-socials { gap: .35rem; }
  .nav-socials a { min-height: 1.95rem; padding: .32rem .5rem; font-size: .66rem; }
  .nav-links { justify-content: flex-end; gap: .15rem; }
  .nav-links a { padding: .4rem .52rem; font-size: .84rem; }
}

@media (max-width: 420px) {
  .navbar { padding: .8rem 1rem; }
  .logo { width: 2.4rem; }
  .nav-socials { gap: .25rem; }
  .nav-socials a { width: 1.8rem; min-height: 1.8rem; justify-content: center; padding: 0; }
  .nav-socials a span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
  .nav-links { gap: .08rem; }
  .nav-links a { padding: .35rem .42rem; font-size: .78rem; }
}

@media (prefers-reduced-motion: reduce) {
  .logo { transition: none; }
}
.contact-menu { position: relative; z-index: 12; }
.contact-menu summary { display: flex; min-height: 2.15rem; align-items: center; gap: .35rem; padding: .45rem .7rem; border: 0; border-radius: 999px; background: transparent; box-shadow: none; color: var(--menu-ink); cursor: pointer; font-size: .82rem; font-weight: 700; list-style: none; }
.contact-menu summary:hover { background: rgba(255,255,255,.2); }
.contact-menu summary::-webkit-details-marker { display: none; }
.contact-menu summary:focus-visible { outline: 3px solid var(--brand-orange); outline-offset: 3px; }
.contact-menu__chevron { display: inline-block; transition: transform .2s ease; }
.contact-menu[open] .contact-menu__chevron { transform: rotate(180deg); }
.contact-menu .nav-socials { position: absolute; top: calc(100% + .55rem); right: 0; display: flex; width: 14rem; align-items: stretch; flex-direction: column; gap: .25rem; padding: .55rem; border: 1px solid color-mix(in srgb, var(--menu-ink) 44%, transparent); border-radius: 1.2rem; background: var(--menu-surface); box-shadow: 0 1rem 2.5rem rgba(90,21,33,.24), inset 0 1px rgba(255,255,255,.48); backdrop-filter: blur(20px) saturate(125%); -webkit-backdrop-filter: blur(20px) saturate(125%); }
.about-menu .nav-socials { right: auto; left: 0; }
.contact-menu .nav-socials a { position: static; display: flex; width: 100%; min-height: 2.5rem; justify-content: flex-start; margin: 0; padding: .55rem .7rem; border: 0; border-radius: .7rem; background: transparent; box-shadow: none; color: var(--brand-wine); font-size: .88rem; text-align: left; }
.contact-menu .nav-socials a span { position: static; width: auto; height: auto; overflow: visible; clip: auto; white-space: normal; }
.contact-menu .nav-socials a:hover, .contact-menu .nav-socials a:focus-visible { background: rgba(154,0,75,.1); color: var(--brand-wine); box-shadow: none; transform: none; text-decoration: none; }
.navbar--hero .contact-menu .nav-socials { box-shadow: inset 0 1px rgba(255,255,255,.48), 0 1rem 2.5rem rgba(40,0,15,.35); }
.navbar--hero .contact-menu .nav-socials a { color: #fff; }
.navbar--hero .contact-menu .nav-socials a:hover, .navbar--hero .contact-menu .nav-socials a:focus-visible { background: rgba(255,255,255,.2); color: #fff; }
@media (prefers-reduced-motion: reduce) { .contact-menu__chevron { transition: none; } }
</style>
