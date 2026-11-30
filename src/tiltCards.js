import { gsap } from 'gsap'

const cardSelector = '.qa-work__item, .evidence-card, .skills-grid article, .home-skill-group, .process-flow li, .about-qa__facts li, .quality-areas__list article'

export default {
  mounted(container) {
    const findCard = (target) => {
      const card = target instanceof Element ? target.closest(cardSelector) : null
      return card && container.contains(card) ? card : null
    }
    const move = (event) => {
      if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
      const card = findCard(event.target)
      if (!card) return
      const bounds = card.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - .5
      const y = (event.clientY - bounds.top) / bounds.height - .5
      card.style.setProperty('--glass-x', `${(x + .5) * 100}%`)
      card.style.setProperty('--glass-y', `${(y + .5) * 100}%`)
      gsap.to(card, { rotateX: -y * 7, rotateY: x * 9, y: -5, scale: 1.01, transformPerspective: 1100, duration: .42, ease: 'power3.out', overwrite: 'auto' })
    }
    const leave = (event) => {
      if (event.pointerType === 'touch') return
      const card = findCard(event.target)
      if (!card || (event.relatedTarget instanceof Node && card.contains(event.relatedTarget))) return
      gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, scale: 1, duration: .65, ease: 'elastic.out(.7, .55)', overwrite: 'auto', clearProps: 'transform' })
    }
    container.addEventListener('pointermove', move)
    container.addEventListener('pointerout', leave)
    container._tiltCardsCleanup = () => {
      container.removeEventListener('pointermove', move)
      container.removeEventListener('pointerout', leave)
      container.querySelectorAll(cardSelector).forEach((card) => gsap.killTweensOf(card))
    }
  },
  beforeUnmount(container) {
    container._tiltCardsCleanup?.()
    delete container._tiltCardsCleanup
  }
}
