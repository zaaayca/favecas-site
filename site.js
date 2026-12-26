// Mobile menu and newsletter form.
{
  const b = document.getElementById('menu-button'), m = document.getElementById('mobile-menu');
  b.addEventListener('click', () => {
    m.hidden = !m.hidden;
    b.setAttribute('aria-expanded', String(!m.hidden));
    b.setAttribute('aria-label', m.hidden ? 'Ouvrir le menu' : 'Fermer le menu');
  });
  m.addEventListener('click', e => { if (e.target.closest('a')) m.hidden = true; });
  // Transcript / study document tabs on episode pages.
  for (const list of document.querySelectorAll('[role=tablist]')) {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const pick = t => { for (const x of tabs) {
      const on = x === t, panel = document.getElementById(x.getAttribute('aria-controls'));
      x.setAttribute('aria-selected', String(on));
      x.dataset.state = panel.dataset.state = on ? 'active' : 'inactive';
      panel.hidden = !on;
    } };
    for (const t of tabs) t.addEventListener('click', () => pick(t));
    list.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const t = tabs[(tabs.indexOf(document.activeElement) + 1) % tabs.length];
      t.focus(); pick(t);
    });
  }
  // Not connected to a mailing service yet, so nothing is reported as sent.
  for (const f of document.querySelectorAll('footer form')) f.addEventListener('submit', e => {
    e.preventDefault();
    f.nextElementSibling.hidden = false;
  });
}
