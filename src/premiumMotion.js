// Selective, one-shot editorial reveals; never attach to the arena or its children.
let observer
const handlers=new WeakMap()
export const revealGroup={
 mounted(el){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches||el.getBoundingClientRect().top<innerHeight-30)return
  el.classList.add('premium-pending')
  const show=()=>{el.classList.remove('premium-pending');el.classList.add('premium-visible');observer?.unobserve(el)}
  observer ||= new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)handlers.get(entry.target)?.()}, {rootMargin:'0px 0px -24px 0px'})
  handlers.set(el,show)
  el.addEventListener('focusin',show)
  observer.observe(el)
 },
 unmounted(el){observer?.unobserve(el);const show=handlers.get(el);if(show)el.removeEventListener('focusin',show)}
}
const glints=new WeakMap()
export const glint={
 mounted(el){
  if(!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return
  let raf=0,x=0,y=0
  function move(e){x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(()=>{raf=0;const r=el.getBoundingClientRect(),px=(x-r.left)/r.width,py=(y-r.top)/r.height;el.style.setProperty('--glint-x',px*100+'%');el.style.setProperty('--glint-y',py*100+'%');el.style.setProperty('--tilt-x',(0.5-py)*3+'deg');el.style.setProperty('--tilt-y',(px-0.5)*3+'deg')})}
  function leave(){cancelAnimationFrame(raf);raf=0;el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg')}
  el.classList.add('premium-glint')
  el.addEventListener('pointermove',move,{passive:true});el.addEventListener('pointerleave',leave,{passive:true})
  glints.set(el,()=>{leave();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)})
 },
 unmounted(el){glints.get(el)?.()}
}
