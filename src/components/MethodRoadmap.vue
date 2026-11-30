<template>
  <div ref="root" class="method-map">
    <div class="method-map__scene" aria-hidden="true">
      <div class="method-map__grid"></div>
      <div class="method-map__callout method-map__callout--first"><span>ANÁLISIS DEL FLUJO</span><strong>Observar · preparar · explorar</strong><small>De la experiencia a los escenarios de prueba</small></div>
      <div class="method-map__callout method-map__callout--second"><span>VALIDACIÓN</span><strong>Priorizar · comprobar · aprender</strong><small>Del hallazgo a la siguiente revisión</small></div>
      <svg class="method-map__route" viewBox="0 0 1200 300" preserveAspectRatio="none">
        <defs><linearGradient id="method-route-gradient" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#e64715"/><stop offset=".5" stop-color="#d52f65"/><stop offset="1" stop-color="#9a004b"/></linearGradient></defs>
        <path class="method-map__route-base" d="M 100 210 H 490 C 590 210 585 100 700 100 H 1100" />
        <path ref="route" class="method-map__route-progress" d="M 100 210 H 490 C 590 210 585 100 700 100 H 1100" />
      </svg>
      <div v-for="(step, index) in steps" :key="step.title" class="method-map__station" :class="[`method-map__station--${index + 1}`, { 'method-map__station--future': step.label === 'En preparación' }]"><span class="method-map__hex">{{ String(index + 1).padStart(2, '0') }}</span><strong>{{ step.short }}</strong><small>{{ step.label }}</small></div>
    </div>
    <ol class="method-map__steps">
      <li v-for="(step, index) in steps" :key="step.title" class="method-map__step" :class="{ 'method-map__step--future': step.label === 'En preparación' }"><span class="method-map__mobile-node" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span><div><span class="method-map__eyebrow">{{ step.label }}</span><h3>{{ step.title }}</h3><p>{{ step.description }}</p></div></li>
    </ol>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const root = ref(null)
const route = ref(null)
const steps = [
  { short: 'Explorar', label: 'Práctica aplicada', title: 'Explorar y validar flujos', description: 'Reviso actividades, respuestas, audio y progreso desde la perspectiva de quien usa el producto.' },
  { short: 'Preparar', label: 'En preparación', title: 'Documentar casos de prueba', description: 'Preparar escenarios, pasos y resultados esperados para publicar casos de prueba.' },
  { short: 'Investigar', label: 'Práctica aplicada', title: 'Detectar y reproducir', description: 'Identifico y corrijo problemas de UX, audio, respuestas y progreso durante el desarrollo.' },
  { short: 'Priorizar', label: 'Práctica aplicada', title: 'Valorar el impacto', description: 'Considero cómo afecta cada incidencia a la claridad y continuidad de la experiencia.' },
  { short: 'Validar', label: 'Práctica aplicada', title: 'Revisar cambios y pantallas', description: 'Compruebo correcciones, adaptación responsive y accesibilidad cognitiva de los recorridos.' },
  { short: 'Automatizar', label: 'En preparación', title: 'Documentar y automatizar', description: 'Publicar un registro de incidencias y crear pruebas E2E con JavaScript, Playwright y GitHub Actions.' }
]
let animationContext
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  animationContext = gsap.matchMedia()
  animationContext.add('(prefers-reduced-motion: no-preference)', () => {
    const length = route.value.getTotalLength()
    const section = root.value.closest('.quality-process')
    // En pantallas estrechas el mapa es más alto que la ventana: fijarlo
    // impediría leer todas las etapas. Allí el progreso sigue el scroll normal.
    const canPin = window.matchMedia('(min-width: 781px)').matches && root.value.offsetHeight <= window.innerHeight
    const timeline = gsap.timeline({ scrollTrigger: canPin ? {
      trigger: section,
      start: () => section.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top',
      end: () => `+=${window.innerHeight}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true
    } : { trigger: root.value, start: 'top 80%', end: 'bottom 55%', scrub: true, invalidateOnRefresh: true } })
    timeline.fromTo(route.value, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0)
    timeline.fromTo(root.value.querySelector('.method-map__steps'), { '--route-progress': 0 }, { '--route-progress': 1, duration: 1, ease: 'none' }, 0)
    timeline.fromTo(root.value.querySelectorAll('.method-map__hex'), { '--node-active': 0 }, { '--node-active': 1, stagger: .14, duration: .12, ease: 'none' }, 0)
    timeline.fromTo(root.value.querySelectorAll('.method-map__mobile-node'), { '--node-active': 0 }, { '--node-active': 1, stagger: .12, duration: .12, ease: 'none' }, 0)
    return () => timeline.kill()
  })
})
onBeforeUnmount(() => animationContext?.revert())
</script>

<style scoped>
.method-map { margin-top: 2.5rem; border: 1px solid rgba(255,255,255,.82); border-radius: 2.35rem; padding: clamp(1.25rem, 2.5vw, 1.75rem); background: linear-gradient(145deg, rgba(255,255,255,.34), rgba(255,245,240,.12)); box-shadow: inset 0 1px 0 rgba(255,255,255,.68), 0 .6rem 1.5rem rgba(90,21,33,.14); backdrop-filter: blur(28px) saturate(118%); -webkit-backdrop-filter: blur(28px) saturate(118%); }
.method-map__scene { position: relative; height: clamp(20rem, 32vw, 27rem); overflow: hidden; border: 1px solid rgba(255,255,255,.68); border-radius: 1.6rem; background: radial-gradient(ellipse at 62% 85%, rgba(230,71,21,.1), transparent 45%), linear-gradient(145deg, rgba(255,255,255,.34), rgba(255,245,240,.12)); box-shadow: inset 0 1px 0 rgba(255,255,255,.68), 0 .4rem 1rem rgba(90,21,33,.08); }
.method-map__grid { position: absolute; inset: 0; opacity: .42; background-image: radial-gradient(rgba(154,0,75,.32) .7px, transparent .7px); background-size: 18px 18px; mask-image: linear-gradient(transparent, #000 20%, #000 85%, transparent); }
.method-map__route { position: absolute; inset: 13% 0 auto; width: 100%; height: 70%; overflow: visible; }.method-map__route path { fill: none; stroke-linecap: round; stroke-linejoin: round; }.method-map__route-base { stroke: rgba(154,0,75,.15); stroke-width: 7; }.method-map__route-progress { stroke: url(#method-route-gradient); stroke-width: 5; filter: drop-shadow(0 0 6px rgba(213,47,101,.6)); }
.method-map__station { position: absolute; display: grid; justify-items: center; width: 13%; transform-origin: center top; text-align: center; }.method-map__station--1 { left: 1.83%; top: 57%; }.method-map__station--2 { left: 18.5%; top: 57%; }.method-map__station--3 { left: 35.17%; top: 57%; }.method-map__station--4 { left: 51.83%; top: 31.3%; }.method-map__station--5 { left: 68.5%; top: 31.3%; }.method-map__station--6 { left: 85.17%; top: 31.3%; }
.method-map__hex { display: grid; width: 2.9rem; height: 2.9rem; place-items: center; border-radius: 50%; background: linear-gradient(145deg, #e64715, #9a004b); box-shadow: 0 0 1rem rgba(154,0,75,.3); color: #fff; font-family: ui-monospace, monospace; font-size: .8rem; font-weight: 800; }.method-map__station strong { margin-top: .5rem; font-size: .87rem; }.method-map__station small { margin-top: .1rem; color: #665660; font-size: .7rem; }.method-map__station--future .method-map__hex { background: #fff3f6; color: var(--brand-magenta); outline: 2px solid var(--brand-magenta); }
.method-map__callout { position: absolute; z-index: 1; display: grid; gap: .35rem; width: min(27%, 18rem); padding: .85rem 1rem; border: 1px solid rgba(255,255,255,.82); border-radius: .9rem; background: linear-gradient(145deg, rgba(255,255,255,.7), rgba(255,245,240,.35)); box-shadow: inset 0 1px rgba(255,255,255,.68), 0 .6rem 1.5rem rgba(90,21,33,.14); backdrop-filter: blur(28px) saturate(118%); -webkit-backdrop-filter: blur(28px) saturate(118%); }.method-map__callout--first { top: 8%; left: 18%; }.method-map__callout--second { top: 65%; right: 12%; }.method-map__callout span, .method-map__eyebrow { color: var(--brand-magenta); font-family: ui-monospace, monospace; font-size: .68rem; font-weight: 800; letter-spacing: .06em; }.method-map__callout strong { font-size: .88rem; }.method-map__callout small { color: #665660; font-size: .75rem; line-height: 1.4; }
.method-map__steps { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 1rem; margin: 1.5rem 0 0; padding: 1.4rem 0 0; border-top: 2px solid rgba(154,0,75,.25); list-style: none; }.method-map__step h3 { margin: .5rem 0 0; color: var(--brand-ink); font-size: 1rem; line-height: 1.2; }.method-map__step p { margin: .65rem 0 0; color: #625863; font-size: .88rem; line-height: 1.5; }.method-map__mobile-node { display: none; }
@media (max-width: 780px) { .method-map__scene { display: none; }.method-map__steps { position: relative; grid-template-columns: 1fr; gap: 0; margin-top: 0; padding: 0; border: 0; }.method-map__steps::before { position: absolute; top: 1.3rem; bottom: 1.3rem; left: 1.35rem; width: 2px; background: linear-gradient(var(--brand-orange),var(--brand-magenta)); content: ''; }.method-map__step { position: relative; display: grid; grid-template-columns: 2.8rem minmax(0,1fr); gap: 1rem; padding: 0 0 1.5rem; }.method-map__step:last-child { padding-bottom: 0; }.method-map__mobile-node { z-index: 1; display: grid; width: 2.8rem; height: 2.8rem; place-items: center; border: 1px solid rgba(255,255,255,.8); border-radius: 50%; background: linear-gradient(145deg,#e64715,#9a004b); color: #fff; font-family: ui-monospace,monospace; font-size: .8rem; font-weight: 800; box-shadow: 0 0 .8rem rgba(154,0,75,.2); }.method-map__step--future .method-map__mobile-node { border: 1px dashed var(--brand-magenta); background: #fff; color: var(--brand-magenta); }.method-map__step > div { padding: .1rem 0 .2rem; }.method-map__step h3 { font-size: 1.05rem; } }
/* Nodos con el mismo acabado translúcido que los enlaces de contacto. */
.method-map__route-base { stroke: rgba(90,21,33,.18); stroke-width: 9; filter: drop-shadow(0 2px 3px rgba(47,3,30,.16)); }
.method-map__route-progress { stroke-width: 6; filter: drop-shadow(0 1px 2px rgba(255,255,255,.9)) drop-shadow(0 2px 4px rgba(90,21,33,.18)); }
@media (max-width: 780px) { .method-map__steps { --route-progress: 0; }.method-map__steps::before { width: 4px; left: 1.25rem; border-radius: 999px; background: linear-gradient(90deg, rgba(154,0,75,.28), rgba(255,255,255,.9), rgba(230,71,21,.28)); box-shadow: 0 1px 4px rgba(47,3,30,.22); }.method-map__steps::after { position: absolute; top: 1.3rem; bottom: 1.3rem; left: 1.25rem; width: 4px; border-radius: 999px; background: linear-gradient(var(--brand-orange),var(--brand-magenta)); transform: scaleY(var(--route-progress)); transform-origin: top; content: ''; pointer-events: none; } }
.method-map__hex, .method-map__mobile-node, .method-map__station--future .method-map__hex, .method-map__step--future .method-map__mobile-node {
  --node-active: 0;
  position: relative;
  isolation: isolate;
  border: 1px solid rgba(255,255,255,.72);
  outline: none;
  background: linear-gradient(145deg, rgba(255,255,255,.65), rgba(255,245,240,.32));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 .55rem 1.3rem rgba(47,3,30,.16);
  color: var(--brand-wine);
  backdrop-filter: blur(.7rem);
  -webkit-backdrop-filter: blur(.7rem);
  transition: background .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.method-map__hex::before, .method-map__mobile-node::before { position: absolute; z-index: -1; inset: 0; border-radius: inherit; background: linear-gradient(145deg, rgba(230,71,21,.58), rgba(154,0,75,.24)); box-shadow: 0 0 .8rem rgba(230,71,21,.45); content: ''; opacity: var(--node-active); pointer-events: none; }
.method-map__station--future .method-map__hex, .method-map__step--future .method-map__mobile-node { border: 1px dashed var(--brand-magenta); }
@media (prefers-reduced-motion: reduce) { .method-map__route-progress { stroke-dasharray: none; stroke-dashoffset: 0; }.method-map__steps { --route-progress: 1; }.method-map__hex, .method-map__mobile-node { --node-active: 1; transition: none; } }
</style>
