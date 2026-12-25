// A single observer, no scroll loop; headings remain available without animation.
const pending = new WeakMap()
let observer
function reveal(el) {
  el.classList.remove('title-pending')
  el.classList.add('title-visible')
}
export const revealTitle = {
  mounted(el) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < innerHeight - 36) return
    el.classList.add('title-pending')
    observer ||= new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        reveal(entry.target)
        observer.unobserve(entry.target)
      }
    }, {rootMargin:'0px 0px -24px 0px',threshold:0})
    observer.observe(el)
    const onFocus = () => { reveal(el); observer.unobserve(el) }
    el.addEventListener('focusin', onFocus)
    pending.set(el,onFocus)
  },
  unmounted(el) {
    observer?.unobserve(el)
    const handler = pending.get(el)
    if (handler) el.removeEventListener('focusin',handler)
  }
}
