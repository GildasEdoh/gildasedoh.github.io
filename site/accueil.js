import { el, boutonJouer, lireFiche, lancer } from './commun.js';

const liste = document.querySelector('#liste');
const dossiers = await (await fetch('/jeux/jeux.json', { cache: 'no-cache' })).json();
const resultats = await Promise.allSettled(dossiers.map(lireFiche));
const fiches = resultats.filter((r) => r.status === 'fulfilled').map((r) => r.value);
for (const r of resultats) if (r.status === 'rejected') console.error(r.reason);

liste.replaceChildren(...fiches.map((f) => {
  const page = `/jeux/${f.dossier}/`;
  return el('article', { class: 'fiche' },
    el('a', { href: page, tabindex: '-1', 'aria-hidden': 'true' },
      el('img', { src: page + f.image, alt: '', width: 1280, height: 720, loading: 'lazy' })),
    el('div', {},
      el('h3', {}, f.titre),
      f.statut ? el('p', { class: 'statut' }, f.statut) : null,
      el('p', {}, f.resume),
      el('div', { class: 'boutons' }, boutonJouer(f), el('a', { class: 'bouton clair', href: page }, 'Découvrir le jeu'))));
}));

// Bouton du grand titre : lance directement le jeu mis en avant.
const une = document.querySelector('[data-lancer]');
une?.addEventListener('click', (e) => {
  const f = fiches.find((x) => x.dossier === une.dataset.lancer);
  if (f) { e.preventDefault(); lancer(f); }
});
