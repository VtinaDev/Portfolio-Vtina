<template>
  <component :is="embedded ? 'div' : 'LayoutBase'" :class="{ 'projects-layout': !embedded, 'projects-embedded': embedded }">
    <div v-tilt-cards class="case-study" aria-labelledby="projects-title">
      <section class="case-study__hero">
        <header class="projects-intro">
          <p class="eyebrow">Caso de estudio de calidad web</p>
          <component :is="embedded ? 'h2' : 'h1'" id="projects-title" class="projects-intro__title">Juego &amp; Leo: aprender y validar con un producto real.</component>
          <p>Proyecto personal desde 2025: una aplicación educativa en Vue 3 y JavaScript que desarrollo y reviso desde frontend y QA.</p>
        </header>

        <article id="project-details" class="featured-project" aria-labelledby="juego-leo-title">
          <div class="featured-project__visual" :style="{ backgroundImage: `url(${assets.homeBackground})` }"><img class="featured-project__logo" :src="assets.logo" alt="Juego & Leo"></div>
          <div class="featured-project__content">
            <p class="eyebrow eyebrow--dark">Producto real · en desarrollo</p><h2 id="juego-leo-title">Juego &amp; Leo</h2>
            <p class="featured-project__lead">Una app educativa que convierte la lectura y el juego en una experiencia digital cercana, clara y estimulante.</p>
            <p>Desarrollo componentes y recorridos de aprendizaje, con autenticación y datos en Supabase, audio y animaciones GSAP. Reviso respuestas, progreso y adaptación a distintas pantallas.</p>
            <ul class="project-tags" aria-label="Áreas revisadas"><li>Calidad web</li><li>UX y responsive</li><li>Accesibilidad</li><li>JavaScript</li></ul>
            <a class="cta-button glass-button glass-button--secondary" :href="projectLinks.demo" target="_blank" rel="noopener noreferrer">Abrir demo</a>
          </div>
        </article>
      </section>

      <section class="showcase section-shell" aria-labelledby="showcase-title">
        <div class="section-heading"><p class="section-index">01 — Producto y contexto</p><h2 id="showcase-title">La calidad se revisa en los flujos que importan.</h2><p>La demo permite explorar actividades de un producto en desarrollo. Utilizo Vue 3, JavaScript, Vite, Supabase y Vercel; el audio y las animaciones acompañan la experiencia.</p></div>
        <figure class="device-mockup"><img :src="assets.exercisePoster" alt="Actividad de Juego y Leo para completar la palabra sol con una vocal"><figcaption>Ejemplo de actividad interactiva revisada dentro de Juego &amp; Leo.</figcaption></figure>
      </section>

      <section class="quality-process" aria-labelledby="process-title">
        <div class="section-shell">
          <div class="section-heading"><p class="section-index">02 — Método</p><h2 id="process-title">Del recorrido de usuario a la calidad del producto.</h2><p>En Juego &amp; Leo exploro, reviso y valido la experiencia. Esta ruta muestra mi trabajo práctico y los siguientes pasos en preparación.</p></div>
          <MethodRoadmap />
        </div>
      </section>

      <section class="evidence-section section-shell" aria-labelledby="evidence-title">
        <div class="section-heading"><p class="section-index">03 — Evidencias</p><h2 id="evidence-title">Material para revisar la calidad del caso.</h2><p>Los artefactos que todavía no son públicos se muestran con su estado real, sin enlaces de ejemplo.</p></div>
        <div class="evidence-grid">
          <article class="evidence-card"><p class="status status--preparing">En preparación</p><h3>Casos de prueba de Juego &amp; Leo</h3><p>Documento de escenarios, pasos y resultados esperados.</p></article>
          <article class="evidence-card"><p class="status status--preparing">En preparación</p><h3>Registro de incidencias</h3><p>Seguimiento de bugs de audio, UX, responsive y progreso.</p></article>
          <article class="evidence-card"><p class="status status--preparing">En preparación</p><h3>Auditoría de accesibilidad y responsive</h3><p>Hallazgos y validaciones para distintas pantallas y recorridos.</p></article>
          <article class="evidence-card"><p class="status status--preparing">En preparación</p><h3>Repositorio GitHub</h3><p>Se publicará cuando el repositorio esté preparado para revisión.</p></article>
          <a class="evidence-card evidence-card--link" :href="projectLinks.demo" target="_blank" rel="noopener noreferrer"><p class="status status--implemented">Disponible</p><h3>Demo desplegada</h3><p>Explora el producto y sus flujos en producción.</p><span aria-hidden="true">Abrir ↗</span></a>
          <article class="evidence-card"><p class="status status--preparing">En preparación</p><h3>Tests Playwright y workflow</h3><p>E2E y automatización de ejecución con GitHub Actions.</p></article>
        </div>
        <details class="planning-disclosure">
          <summary>Consultar panel de planificación orientativo</summary>
          <EvidenceDashboard />
        </details>
      </section>

      <section v-if="!embedded" class="skills-section section-shell" aria-labelledby="case-skills-title"><div class="section-heading"><p class="section-index">04 — Base técnica</p><h2 id="case-skills-title">Herramientas al servicio de la calidad.</h2></div><div class="skills-grid"><article><h3>QA manual</h3><p>Diseño de casos, pruebas funcionales y exploratorias, regresión y reporte de incidencias.</p></article><article><h3>Calidad web</h3><p>Responsive, UX y accesibilidad cognitiva. Chrome DevTools y Lighthouse ayudan a investigar y revisar la experiencia.</p></article><article><h3>Automatización en preparación</h3><p>JavaScript como base; Playwright y GitHub Actions para futuras pruebas E2E. TypeScript, como siguiente aprendizaje.</p></article><article><h3>Desarrollo y producto</h3><p>HTML, CSS, Vue 3 y Vite para la interfaz; Supabase para datos, GitHub para cambios y Vercel para el despliegue.</p></article></div></section>

      <section v-if="!embedded" class="complementary-section section-shell" aria-labelledby="complementary-title"><p class="section-index">05 — Perspectiva complementaria</p><h2 id="complementary-title">Producto, comunicación y atención al detalle.</h2><p>Mi formación Front-End Web Developer en la UOC, el curso de Python en IT Academy y mi experiencia previa en Clínica Escoda y marketing complementan mi perfil: aportan base técnica, comprensión de usuario, comunicación clara y visión de producto.</p></section>
    </div>
  </component>
</template>

<script>
import LayoutBase from '../components/LayoutBase.vue'
import EvidenceDashboard from '../components/EvidenceDashboard.vue'
import MethodRoadmap from '../components/MethodRoadmap.vue'
import logo from '../assets/juego-leo/logo.webp'
import homeBackground from '../assets/juego-leo/bacground_home_mobile copia.webp'
import experienceImage from '../assets/juego-leo/experience-word-choice.webp'

export default { name: 'Portfolio', components: { LayoutBase, EvidenceDashboard, MethodRoadmap }, props: { embedded: { type: Boolean, default: false } }, data: () => ({ projectLinks: { demo: 'https://juego-leo.vercel.app/' }, assets: { logo, homeBackground, exercisePoster: experienceImage } }) }
</script>

<style scoped>
.planning-disclosure { margin-top: 2rem; }
.planning-disclosure summary { width: fit-content; color: var(--brand-wine); font-weight: 750; cursor: pointer; }
.planning-disclosure summary:focus-visible { outline: 3px solid var(--brand-magenta); outline-offset: 4px; }
.projects-intro__title { margin: 0; font-size: clamp(2.65rem, 6vw, 5.2rem); letter-spacing: -.05em; line-height: 1; }
.projects-embedded { text-align: left; }
.projects-embedded .case-study__hero { padding-top: 2rem; }
.compass-evidence { margin-top: 3rem; }
.compass-evidence__intro { max-width: 48rem; }
.compass-evidence__intro h3 { font-size: clamp(1.8rem, 3vw, 2.7rem); line-height: 1.08; }
.compass-evidence__intro > p:last-child, .compass-evidence__progression p, .compass-evidence__examples-heading > p:last-child { margin: .8rem 0 0; color: #665660; line-height: 1.6; }
.compass-evidence__progression { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 2rem; margin-top: 2rem; padding: clamp(1.4rem, 3vw, 2.5rem); border: 1px solid rgba(154,0,75,.18); border-radius: var(--liquid-card-radius); background: linear-gradient(145deg, rgba(255,255,255,.72), rgba(255,239,243,.4)); box-shadow: inset 0 1px rgba(255,255,255,.9), 0 .8rem 2rem rgba(90,21,33,.08); }
.compass-evidence__label { margin: 0 !important; color: var(--brand-magenta) !important; font-size: .75rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.compass-evidence h4 { margin: .6rem 0 0; font-size: clamp(1.3rem, 2vw, 1.7rem); line-height: 1.15; }
.compass-stages { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .65rem; margin: 0; padding: 0; list-style: none; }
.compass-stages li { display: flex; align-items: center; gap: .75rem; padding: .9rem; border: 1px solid rgba(154,0,75,.13); border-radius: 1rem; background: rgba(255,255,255,.5); font-weight: 700; line-height: 1.3; }
.compass-stages span { color: var(--brand-magenta); font-size: .75rem; }
.compass-evidence__examples { margin-top: 2.5rem; }.compass-evidence__examples-heading { max-width: 42rem; }
.compass-evidence__features { margin-top: 2.5rem; }.compass-features { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin-top: 1.25rem; }.compass-features article { padding: 1.3rem; border: 1px solid rgba(154,0,75,.2); border-radius: 1.2rem; background: transparent; }.compass-features article > span { color: var(--brand-magenta); font-size: .75rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }.compass-features h5 { margin: .7rem 0 0; font-size: 1.15rem; line-height: 1.2; }.compass-features p { margin: .65rem 0 0; color: #665660; line-height: 1.55; }.compass-features strong { display: block; margin-top: 1.15rem; color: var(--brand-wine); font-size: .85rem; }.compass-evidence__note { margin: 1rem 0 0; color: #665660; font-size: .85rem; line-height: 1.5; }
.compass-issues { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin-top: 1.25rem; }
.compass-issues article { padding: 1.25rem; border: 1px solid rgba(154,0,75,.2); border-radius: 1.2rem; background: transparent; }.compass-issues article > span { color: var(--brand-magenta); font-size: .75rem; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }.compass-issues h5 { margin: .7rem 0 0; font-size: 1.1rem; line-height: 1.2; }.compass-issues p { margin: .65rem 0 0; color: #665660; line-height: 1.55; }
.compass-evidence__priority { display: flex; align-items: baseline; gap: 1rem; margin-top: 1rem; padding: 1.1rem 1.25rem; border-left: 3px solid var(--brand-magenta); background: rgba(154,0,75,.05); }.compass-evidence__priority strong { flex: 0 0 auto; }.compass-evidence__priority p { margin: 0; color: #665660; line-height: 1.55; }
@media (max-width: 780px) { .compass-evidence__progression { grid-template-columns: 1fr; }.compass-issues, .compass-features { grid-template-columns: 1fr; }.compass-evidence__priority { flex-direction: column; gap: .4rem; } }
@media (max-width: 420px) { .compass-stages { grid-template-columns: 1fr; } }
.qa-work { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin-top: 2.5rem; }
.qa-work__item { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 1rem; padding: clamp(1.35rem, 2.5vw, 2rem); border: 1px solid #ead9df; border-radius: 1.25rem; background: #fff; }
.qa-work__item--future { border-style: dashed; background: #fffaf1; }
.qa-work__number { color: #a32b40; font-size: .85rem; font-weight: 800; letter-spacing: .06em; }
.qa-work h3 { font-size: clamp(1.35rem, 2vw, 1.7rem); line-height: 1.1; }
.qa-work p:not(.status) { margin: .85rem 0 0; color: #665660; line-height: 1.6; }
.qa-work ul { display: flex; flex-wrap: wrap; gap: .45rem; margin: 1.2rem 0 0; padding: 0; list-style: none; }
.qa-work li { padding: .4rem .65rem; border-radius: 999px; background: #f8edf0; color: #6a2638; font-size: .76rem; font-weight: 700; }
.qa-work__item--future li { background: #f8ebd6; color: #70491b; }
.qa-scenario { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 1.5rem 3rem; margin-top: 1.5rem; padding: clamp(1.5rem, 4vw, 3rem); border-radius: 1.5rem; background: #f8e9e8; }
.qa-scenario h3 { font-size: clamp(1.7rem, 3vw, 2.5rem); line-height: 1.08; }
.qa-scenario div > p:last-child { margin-top: 1rem; color: #665660; line-height: 1.6; }
.qa-scenario ol { display: grid; gap: .7rem; margin: 0; padding: 0; list-style: none; counter-reset: scenario; }
.qa-scenario li { display: grid; grid-template-columns: 2rem 1fr; column-gap: .6rem; align-items: start; counter-increment: scenario; }
.qa-scenario li::before { display: grid; grid-row: span 2; width: 2rem; height: 2rem; place-items: center; border-radius: 50%; background: var(--brand-wine); color: #fff; font-size: .8rem; font-weight: 800; content: counter(scenario); }
.qa-scenario li span { color: #665660; line-height: 1.5; }
.qa-scenario__note { grid-column: 1 / -1; margin: 0; color: #665660; font-size: .85rem; }
@media (max-width: 780px) { .qa-work, .qa-scenario { grid-template-columns: 1fr; } }
:global(body:has(.projects-layout)){background:#fff8f6}:deep(.projects-layout main){padding:0}.case-study{overflow:hidden;color:#2d1724}.case-study__hero,.section-shell{width:min(100% - 2.5rem,74rem);margin:auto;padding:clamp(4rem,9vw,7rem) 0}.projects-intro{max-width:49rem}.eyebrow,.section-index,.status{margin:0 0 .75rem;color:var(--brand-orange);font-size:.74rem;font-weight:800;letter-spacing:.11em;text-transform:uppercase}.projects-intro h1,h2,h3{margin:0;letter-spacing:-.05em;line-height:1}.projects-intro h1{font-size:clamp(2.65rem,6vw,5.2rem)}.projects-intro>p:last-child,.section-heading>p:last-child,.complementary-section>p:last-child{max-width:43rem;margin:1.35rem 0 0;color:#665660;font-size:1.08rem;line-height:1.65}.featured-project{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));overflow:hidden;margin-top:clamp(2.75rem,6vw,5rem);border:1px solid rgba(90,21,33,.1);border-radius:2rem;background:#fff;box-shadow:0 1.25rem 3rem rgba(90,21,33,.1)}.featured-project__visual{display:grid;min-height:25rem;place-items:center;padding:2.5rem;background-color:var(--brand-wine);background-position:center;background-size:cover}.featured-project__logo{width:min(100%,24rem)}.featured-project__content{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:clamp(2rem,5vw,4rem)}.eyebrow--dark{color:var(--brand-wine)}.featured-project h2,.section-heading h2,.complementary-section h2{font-size:clamp(2.2rem,4vw,4rem)}.featured-project__lead{margin:1.25rem 0 .8rem;font-size:1.2rem;font-weight:700;line-height:1.45}.featured-project__content>p:not(.eyebrow):not(.featured-project__lead){color:#665660;line-height:1.65}.project-tags{display:flex;flex-wrap:wrap;gap:.55rem;margin:1.75rem 0;padding:0;list-style:none}.project-tags li{border-radius:999px;padding:.5rem .75rem;background:#f7e8ea;color:var(--brand-wine);font-size:.8rem;font-weight:750}.cta-button{display:inline-flex;align-items:center;gap:.5rem;border-radius:999px;padding:.82rem 1.1rem;background:var(--brand-gradient);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 .6rem 1.3rem rgba(90,21,33,.2)}.cta-button:hover{color:#fff;text-decoration:none;transform:translateY(-.12rem)}.showcase{display:grid;grid-template-columns:minmax(0,.9fr) minmax(18rem,1.1fr);align-items:center;gap:clamp(2rem,7vw,7rem)}.device-mockup{margin:0;padding:clamp(.55rem,1.2vw,.9rem);border-radius:1.6rem;background:#28242a;box-shadow:0 1.25rem 2.5rem rgba(45,23,36,.2)}.device-mockup img{display:block;width:100%;border-radius:1rem}.device-mockup figcaption{margin:.8rem .3rem .1rem;color:#fff;font-size:.85rem}.quality-section{border-top:1px solid #eedde1}.quality-grid,.evidence-grid,.skills-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:2.5rem}.quality-card,.evidence-card,.skills-grid article{min-height:12rem;border:1px solid #ead9df;border-radius:1.25rem;padding:1.4rem;background:#fff}.quality-card h3,.evidence-card h3,.skills-grid h3{font-size:1.3rem}.quality-card p:last-child,.evidence-card p:not(.status),.skills-grid p{margin:.75rem 0 0;color:#665660;line-height:1.55}.status--implemented{color:#526c37}.status--preparing{color:#94621f}.quality-card--implemented{border-top:.32rem solid #6f974f}.quality-card--preparing{border-top:.32rem solid #dfa23b;background:#fffaf1}.quality-process{background:var(--brand-wine);color:#fff}.quality-process .section-index{color:#f4bd75}.process-flow{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.65rem;margin:2.5rem 0 0;padding:0;list-style:none;counter-reset:quality-flow}.process-flow li{min-height:8rem;padding:1rem;border-radius:1rem;background:rgba(255,255,255,.1);font-weight:700;line-height:1.35;counter-increment:quality-flow}.process-flow li::before{display:block;margin-bottom:1.3rem;color:#f4bd75;font-size:.78rem;content:'0' counter(quality-flow)}.evidence-section{border-bottom:1px solid #eedde1}.evidence-card{display:block;color:inherit;text-decoration:none}.evidence-card--link{border-color:rgba(90,21,33,.25);background:#fff2ef}.evidence-card--link span{display:inline-block;margin-top:1rem;color:var(--brand-wine);font-weight:800}.evidence-card--link:hover{color:inherit;text-decoration:none;transform:translateY(-.15rem)}.skills-grid article{min-height:0}.complementary-section{max-width:55rem}.complementary-section>p:last-child{max-width:50rem}@media(max-width:780px){.featured-project,.showcase,.quality-grid,.evidence-grid,.skills-grid{grid-template-columns:1fr}.featured-project__visual{min-height:18rem}.process-flow{grid-template-columns:repeat(2,1fr)}.case-study__hero,.section-shell{width:min(100% - 2rem,74rem)}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important}}
/* Identidad visual compartida: paleta cálida y superficies liquid glass. */
.case-study { overflow: visible; color: var(--brand-ink); }
.featured-project, .qa-work__item, .evidence-card, .skills-grid article, .qa-scenario {
  border: 1px solid rgba(255, 255, 255, .82);
  border-radius: var(--liquid-card-radius);
  background: linear-gradient(145deg, rgba(255, 248, 246, .96), rgba(255, 233, 227, .88));
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, .95), inset 0 -8px 18px rgba(90, 21, 33, .05), 0 1rem 2.4rem rgba(90, 21, 33, .12);
  -webkit-backdrop-filter: blur(var(--liquid-glass-blur)) saturate(125%);
  backdrop-filter: blur(var(--liquid-glass-blur)) saturate(125%);
}
.featured-project {
  position: relative;
  isolation: isolate;
  border: 1px solid rgba(245, 247, 255, .6);
  background: linear-gradient(145deg, rgba(245, 247, 255, .35), rgba(245, 247, 255, .08));
  box-shadow: inset 0 1px 0 rgba(245, 247, 255, .7), inset 0 -1px 0 rgba(245, 247, 255, .12), 0 1.4rem 3.6rem rgba(6, 7, 10, .18);
  transition: border-color .35s ease, box-shadow .35s ease;
}
.featured-project::before {
  position: absolute;
  z-index: 3;
  inset: 0;
  border-radius: inherit;
  padding: 2px;
  background: linear-gradient(105deg, rgba(255,255,255,.4), #ff9acd 24%, #ff8d52 46%, #7cfff0 67%, #8cb8ff 82%, rgba(255,255,255,.4));
  background-size: 260% 100%;
  content: '';
  opacity: 0;
  pointer-events: none;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  transition: opacity .3s ease;
}
.featured-project::after {
  position: absolute;
  z-index: 2;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at 50% 35%, rgba(245,247,255,.3), transparent 45%), linear-gradient(125deg, rgba(255,255,255,.22), transparent 25% 72%, rgba(255,255,255,.1));
  content: '';
  pointer-events: none;
}
@media (hover: hover) and (pointer: fine) {
  .featured-project:hover, .featured-project:focus-within { border-color: rgba(245,247,255,.85); box-shadow: inset 0 1px 0 rgba(245,247,255,.8), 0 2rem 4.5rem rgba(6,7,10,.24), 0 0 2rem rgba(255,47,163,.2), 0 0 2.8rem rgba(73,255,231,.14); }
  .featured-project:hover::before, .featured-project:focus-within::before { opacity: 1; }
}
.featured-project__content {
  position: relative;
  z-index: 1;
  background: linear-gradient(145deg, rgba(255, 255, 255, .68), rgba(255, 248, 246, .42));
  -webkit-backdrop-filter: blur(20px) saturate(125%);
  backdrop-filter: blur(20px) saturate(125%);
}
.qa-work__item--future { border: 1px dashed var(--brand-magenta); background: linear-gradient(145deg, #fff8f6, #fbe9ef); }
.qa-work__number, .eyebrow, .section-index { color: var(--brand-magenta); }
.status--implemented { color: #355d33; }
.status--preparing { color: #804512; }
.qa-work li, .qa-work__item--future li, .project-tags li { background: rgba(154, 0, 75, .08); color: var(--brand-wine); }
.qa-scenario { background: linear-gradient(135deg, #fff5f0, #f8dee6); }
.qa-scenario li::before { background: var(--brand-gradient); }
.quality-process { border-radius: var(--liquid-card-radius); background: transparent; color: var(--brand-ink); }
.quality-process .section-index { color: var(--brand-magenta); }
.method-roadmap { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.3rem 1.5rem; margin: 2.5rem 0 0; padding: 0; list-style: none; counter-reset: none; }
.method-roadmap li { position: relative; display: grid; grid-template-columns: 3rem minmax(0,1fr); align-content: start; gap: .9rem; min-width: 0; min-height: 11rem; padding: 1.25rem; border: 1px solid rgba(154,0,75,.2); border-radius: 1.2rem; background: linear-gradient(145deg, rgba(255,255,255,.85), rgba(255,240,245,.48)); box-shadow: inset 0 1px rgba(255,255,255,.95), 0 .6rem 1.5rem rgba(90,21,33,.08); }
.method-roadmap li:not(:nth-child(3n))::after { position: absolute; z-index: 1; top: 2.65rem; left: 100%; width: 1.5rem; height: 2px; background: linear-gradient(90deg, var(--brand-magenta), var(--brand-orange)); content: ''; }
.method-roadmap__node { display: grid; width: 3rem; height: 3rem; place-items: center; border: 1px solid rgba(255,255,255,.8); border-radius: .9rem; background: linear-gradient(145deg, #a9194b, #721533); box-shadow: inset 0 1px rgba(255,255,255,.5), 0 0 1rem rgba(169,25,75,.25); color: #fff; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .85rem; font-weight: 800; }
.method-roadmap__label { display: block; margin: .15rem 0 .5rem; color: var(--brand-magenta); font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }.method-roadmap h3 { margin: 0; color: var(--brand-ink); font-size: 1.05rem; line-height: 1.25; }.method-roadmap p { margin: .6rem 0 0; color: #625863; font-size: .9rem; line-height: 1.5; }.method-roadmap .method-roadmap__future { border-style: dashed; }.method-roadmap__future .method-roadmap__node { background: rgba(154,0,75,.1); border-color: rgba(154,0,75,.3); box-shadow: none; color: var(--brand-magenta); }
@media (max-width: 780px) { .method-roadmap { grid-template-columns: repeat(2,minmax(0,1fr)); }.method-roadmap li:not(:nth-child(3n))::after { display: none; }.method-roadmap li:nth-child(odd)::after { display: block; } }
@media (max-width: 560px) { .method-roadmap { grid-template-columns: 1fr; gap: .8rem; }.method-roadmap li { min-height: 0; }.method-roadmap li:nth-child(odd)::after { display: none; }.method-roadmap li:not(:last-child)::after { display: block; top: 100%; left: 2.7rem; width: 2px; height: .8rem; background: linear-gradient(var(--brand-magenta),var(--brand-orange)); } }
.process-flow li { border: 1px solid rgba(140, 13, 51, .3); background: #a9194b; box-shadow: inset 0 1px rgba(255, 255, 255, .3); color: #fff; }
.process-flow li::before { color: #fff; }
.evidence-card--link { border-color: rgba(154, 0, 75, .32); background: linear-gradient(145deg, #fff8f6, #f9d9df); }
/* Reflejos y color detrás de las superficies para que la transparencia sea visible. */
.evidence-grid, .skills-grid {
  padding: .75rem;
  border-radius: 1.75rem;
  background: radial-gradient(circle at 10% 12%, rgba(230, 71, 21, .24), transparent 38%), radial-gradient(circle at 90% 85%, rgba(154, 0, 75, .22), transparent 42%), #fff4f0;
}
.qa-work__item, .evidence-card, .skills-grid article {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, .85);
  background: linear-gradient(145deg, rgba(255, 255, 255, .64), rgba(255, 248, 246, .32));
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, .95), inset 0 -8px 18px rgba(90, 21, 33, .1), 0 1rem 2.4rem rgba(154, 0, 75, .18);
  transition: box-shadow var(--liquid-glass-ease), transform var(--liquid-glass-ease);
}
.qa-work__item--future { border: 1px dashed rgba(154, 0, 75, .65); }
.qa-work__item::before, .evidence-card::before, .skills-grid article::before {
  position: absolute;
  z-index: 0;
  top: 1px;
  right: 7%;
  left: 7%;
  height: 38%;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(255, 255, 255, .72), rgba(255, 255, 255, .04));
  filter: blur(5px);
  content: '';
  pointer-events: none;
}
.qa-work__item > *, .evidence-card > *, .skills-grid article > * { position: relative; z-index: 1; }
.evidence-card--link { border-color: rgba(154, 0, 75, .45); background: linear-gradient(145deg, rgba(255, 255, 255, .7), rgba(255, 221, 229, .42)); }
.evidence-grid, .skills-grid { background: transparent; }
.evidence-card, .evidence-card--link, .skills-grid article { border-color: rgba(154, 0, 75, .2); background: transparent; -webkit-backdrop-filter: none; backdrop-filter: none; }
.evidence-card::before, .skills-grid article::before { display: none; }
.process-flow li { transition: background .25s ease, border-color .25s ease; }
.process-flow li small { display: block; margin-top: .65rem; color: #fff; font-size: .75rem; font-weight: 600; }
.cta-button { border: 1px solid rgba(255, 255, 255, .72); background: var(--brand-gradient); box-shadow: inset 0 1px 1px rgba(255, 255, 255, .6), 0 .6rem 1.35rem rgba(230, 71, 21, .3); transition: transform var(--liquid-glass-ease), box-shadow var(--liquid-glass-ease); }
.cta-button:focus-visible, .evidence-card--link:focus-visible { outline: 3px solid var(--brand-magenta); outline-offset: 4px; }
@media (hover: hover) and (pointer: fine) {
  .qa-work__item:hover, .skills-grid article:hover { box-shadow: inset 0 1px 1px #fff, inset 0 -8px 18px rgba(90, 21, 33, .1), 0 1.35rem 3rem rgba(154, 0, 75, .22); transform: translateY(-3px); }
  .process-flow li:hover { border-color: rgba(140, 13, 51, .65); background: #8c0d33; }
  .evidence-card--link:hover, .cta-button:hover { box-shadow: inset 0 1px 1px rgba(255, 255, 255, .85), 0 .9rem 1.8rem rgba(154, 0, 75, .24); transform: translateY(-2px); }
}
@media (prefers-reduced-motion: reduce) {
  .qa-work__item:hover, .skills-grid article:hover, .evidence-card--link:hover, .cta-button:hover { transform: none; }
  .process-flow li { transition: none; }
}
.featured-project, .evidence-card, .evidence-card--link, .skills-grid article, .device-mockup { box-shadow: inset 0 1px 1px rgba(255,255,255,.65), 0 .5rem 1.4rem rgba(90,21,33,.09); }
@media (hover: hover) and (pointer: fine) { .featured-project:hover, .featured-project:focus-within, .evidence-card--link:hover, .skills-grid article:hover { box-shadow: inset 0 1px 1px rgba(255,255,255,.8), 0 .75rem 1.7rem rgba(90,21,33,.13), 0 0 .8rem rgba(154,0,75,.08); } }
.featured-project { border: 1px solid rgba(255,255,255,.82); border-radius: 2rem; background: linear-gradient(145deg, rgba(255,255,255,.34), rgba(255,245,240,.12)); box-shadow: inset 0 1px rgba(255,255,255,.7), 0 .45rem 1.2rem rgba(90,21,33,.08); backdrop-filter: blur(20px) saturate(125%); -webkit-backdrop-filter: blur(20px) saturate(125%); }
.featured-project::before { display: none; }
.featured-project__content { background: linear-gradient(145deg, rgba(255,255,255,.68), rgba(255,245,240,.35)); }
@media (hover: hover) and (pointer: fine) { .featured-project:hover, .featured-project:focus-within { border-color: rgba(255,255,255,.96); box-shadow: inset 0 1px rgba(255,255,255,.8), 0 .7rem 1.5rem rgba(154,0,75,.13); } }
</style>
