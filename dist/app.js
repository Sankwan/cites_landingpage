'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); nav.classList.remove('open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.classList.toggle('open', open); });
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
const steps = {
  scan: ['Bring the QR code into focus.', 'Open the scanner in the app and align the certificate’s QR code within the frame.', 'Camera access is needed to scan.'],
  check: ['Get the official side of the story.', 'Review the status returned by the registry and open the official certificate copy. An unchecked status still needs confirmation.', 'Internet access is needed to retrieve the record.'],
  compare: ['The details make the difference.', 'Compare every detail on the paper with the official copy on your phone. Follow your agency’s procedure if anything differs.', 'A QR code can be copied. Always compare the paper.']
};
const tabs = Array.from(document.querySelectorAll('[data-step]'));
function selectStep(tab) { tabs.forEach(item => { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; }); const [title, copy, hint] = steps[tab.dataset.step]; document.querySelector('#demo-title').textContent = title; document.querySelector('#demo-copy').textContent = copy; document.querySelector('#demo-hint').textContent = hint; document.querySelector('#workflow-panel').setAttribute('aria-labelledby', tab.id); }
tabs.forEach((tab, index) => { tab.addEventListener('click', () => selectStep(tab)); tab.addEventListener('keydown', event => { let next; if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length; else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = tabs.length - 1; if (next !== undefined) { event.preventDefault(); selectStep(tabs[next]); tabs[next].focus(); } }); });
document.querySelector('#year').textContent = new Date().getFullYear();
