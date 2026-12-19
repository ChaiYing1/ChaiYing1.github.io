'use strict';

const toggle = document.querySelector('.menu-toggle');
const masthead = document.querySelector('.masthead');
const nav = document.getElementById('sections');
const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');

toggle.hidden = false;
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
});
nav.addEventListener('click', closeMenu);
document.addEventListener('click', event => {
  if (!masthead.contains(event.target)) closeMenu();
});
masthead.addEventListener('focusout', event => {
  if (!masthead.contains(event.relatedTarget)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
matchMedia('(max-width: 50rem)').addEventListener('change', closeMenu);

const wechat = document.getElementById('wechat');
const wechatLink = document.getElementById('wechat-link');
wechatLink.addEventListener('click', event => {
  if (!wechat.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  wechat.showModal();
});
wechat.addEventListener('click', event => {
  if (event.target !== wechat) return;
  const rect = wechat.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) wechat.close();
});

const motion = document.getElementById('motion-toggle');
const cloud = document.getElementById('cloud');
const still = cloud.parentElement.querySelector('source');
const preference = matchMedia(still.media);

// Switching picture sources also prevents a GIF download for reduced-motion readers.
function setStill(paused) {
  still.media = paused ? 'all' : 'not all';
  motion.classList.toggle('is-still', paused);
  motion.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
}
motion.hidden = false;
setStill(preference.matches);
motion.addEventListener('click', () => setStill(!motion.classList.contains('is-still')));
preference.addEventListener('change', event => setStill(event.matches));
