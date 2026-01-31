const lines = document.querySelectorAll('.lines path');

gsap.set(lines, { drawSVG: '50% 50%' });
gsap.to(lines, { drawSVG: true, duration: 1, delay: 0.5, ease: 'expo.out' });
gsap.fromTo(
  '.tI',
  { opacity: 0 },
  { opacity: 1, duration: 2.5, stagger: 0.1, ease: 'circ.out' }
);
const days = document.querySelectorAll('.day');

days.forEach(day => {
  day.addEventListener('mouseenter', () => {
    gsap.to(day, {
      scale: 1.1,
      transformOrigin: '50% 50%',
      duration: 1,
      ease: 'circ.out'
    });
    days.forEach(other => {
      if (other !== day)
        gsap.to(other, { opacity: 0.8, duration: 1, ease: 'circ.out' });
    });
  });
  day.addEventListener('mouseleave', () => {
    gsap.to(day, {
      scale: 1,
      transformOrigin: '50% 50%',
      duration: 1,
      ease: 'expo.out'
    });
    days.forEach(other => {
      if (other !== day)
        gsap.to(other, { opacity: 1, duration: 1, ease: 'circ.out' });
    });
  });
});
