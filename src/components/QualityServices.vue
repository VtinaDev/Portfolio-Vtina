<template>
  <section id="areas-qa" class="quality-areas" aria-labelledby="areas-title">
    <div class="quality-areas__inner">
      <div class="quality-areas__heading"><p class="quality-intro__label">Áreas de calidad</p><h2 id="areas-title">QA Web</h2><p>Qué puedo aportar a un equipo de producto.</p></div>
      <div class="quality-areas__layout">
        <div v-tilt-cards class="quality-areas__list">
          <article><svg class="quality-areas__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5M8 10.5l1.8 1.8 3.7-3.7"/></svg><div><h3>Pruebas funcionales y exploratorias</h3><p>Revisar recorridos, respuestas y comportamientos para detectar problemas y fricciones.</p></div><span>QA manual</span></article>
          <article><svg class="quality-areas__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9h8v5a4 4 0 0 1-8 0V9ZM9 9V7a3 3 0 0 1 6 0v2M5 10h3m8 0h3M5 15h3m8 0h3M7 5l2 2m8-2-2 2M12 9v9"/></svg><div><h3>Incidencias y validación de cambios</h3><p>Investigar lo que ocurre, reproducir problemas y comprobar las correcciones.</p></div><span>Calidad web</span></article>
          <article><svg class="quality-areas__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="14" height="11" rx="2"/><path d="M7 19h5M9.5 15v4"/><rect x="17" y="9" width="4.5" height="10" rx="1"/></svg><div><h3>Responsive, UX y accesibilidad</h3><p>Observar la claridad y adaptación de la experiencia desde la perspectiva del usuario.</p></div><span>Experiencia</span></article>
          <article><svg class="quality-areas__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14"/></svg><div><h3>Automatización de flujos críticos</h3><p>Aprendizaje de JavaScript y Playwright orientado a futuras pruebas E2E.</p></div><span>En progreso</span></article>
        </div>
      </div>
      <a class="quality-areas__link glass-button glass-button--secondary" href="#projects-title">Explorar el caso de Juego &amp; Leo</a>
    </div>
  </section>
</template>

<style scoped>
.quality-intro,.quality-areas { text-align:left; color:var(--brand-ink); background:transparent; }
.quality-intro__inner,.quality-areas__inner { width:min(100% - 3rem,75rem); margin:auto; padding:clamp(5rem,10vw,9rem) 0; }
.quality-intro__label { margin:0 0 1.25rem; color:var(--brand-magenta); font-size:.85rem; font-weight:800; letter-spacing:.12em; text-transform:uppercase; }
.quality-intro h2 { max-width:20ch; margin:0; font-size:clamp(2.35rem,5vw,4.75rem); line-height:1.05; }
.quality-intro__inner>p:last-child { max-width:42rem; margin:2rem 0 0; color:#625863; font-size:1.12rem; line-height:1.65; }
.quality-areas__heading h2 { margin:0; font-size:clamp(3.4rem,8vw,7.5rem); line-height:.95; }
.quality-areas__heading>p:last-child { margin:1rem 0 0; color:#625863; font-size:1.1rem; }
.quality-areas__layout { max-width:55rem; margin-top:3rem; }
.quality-areas__list article { display:grid; grid-template-columns:2.8rem minmax(0,1fr) auto; gap:1rem; align-items:start; padding:1.2rem 0; border-top:1px solid rgba(90,21,33,.25); }
.quality-areas__icon { width:2rem; height:2rem; margin:.1rem auto 0; color:rgba(154,0,75,.78); filter:drop-shadow(0 1px 0 rgba(255,255,255,.95)) drop-shadow(0 0 .45rem rgba(255,190,216,.65)) drop-shadow(0 .2rem .3rem rgba(90,21,33,.15)); transition:filter .3s ease,transform .3s ease; }
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) { .quality-areas__list article:hover .quality-areas__icon { filter:drop-shadow(0 1px 0 #fff) drop-shadow(0 0 .7rem rgba(255,167,205,.8)) drop-shadow(0 .25rem .35rem rgba(90,21,33,.18)); transform:translateY(-.25rem) scale(1.06); } }
@media (prefers-reduced-motion:reduce) { .quality-areas__icon { transition:none; } }
.quality-areas__list article:last-child { border-bottom:1px solid rgba(90,21,33,.25); }
.quality-areas__list h3 { margin:0; font-size:1.15rem; line-height:1.25; }
.quality-areas__list p { max-width:34rem; margin:.35rem 0 0; color:#625863; line-height:1.55; }
.quality-areas__list span { padding:.35rem .65rem; border:1px solid rgba(90,21,33,.35); border-radius:999px; color:var(--brand-wine); font-size:.8rem; white-space:nowrap; }
.quality-areas__link { display:inline-flex; margin-top:2.5rem; padding:.85rem 1.25rem; border:1px solid rgba(90,21,33,.3); border-radius:999px; background:rgba(255,255,255,.5); box-shadow:inset 0 1px rgba(255,255,255,.85),0 .6rem 1.4rem rgba(40,0,15,.12); color:var(--brand-wine); font-weight:800; }
.quality-areas__link:hover { background:var(--brand-wine); color:#fff; text-decoration:none; }.quality-areas__link:focus-visible { outline:3px solid var(--brand-magenta); outline-offset:4px; }
@media(max-width:720px) { .quality-intro__inner,.quality-areas__inner { width:calc(100% - 2.5rem); }.quality-areas__list article { grid-template-columns:2.8rem minmax(0,1fr); }.quality-areas__list span { grid-column:2; justify-self:start; } }
</style>
