export const motion = matchMedia('(prefers-reduced-motion: no-preference)');

// A cancelled animation must not replay when the element or motion returns.
function finish(event: AnimationEvent) {
  (event.target as Element).classList.remove('animating');
}
document.addEventListener('animationend', finish);
document.addEventListener('animationcancel', finish);
