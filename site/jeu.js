import { el, boutonJouer, lireFiche, lancer } from './commun.js';

// Le nom du dossier dans l'adresse dit quelle fiche afficher : /jeux/<dossier>/
const dossier = location.pathname.split('/').filter(Boolean)[1];
const f = await lireFiche(dossier);
const bande = (classe, ...x) => el('section', { class: `bande ${classe}` }, ...x);
const sections = [];

sections.push(bande('tete', el('div', { class: 'deux' },
  el('div', {},
    el('h1', {}, f.titre),
    f.sousTitre ? el('p', { class: 'sous' }, f.sousTitre) : null,
    el('p', {}, f.resume),
    el('div', { class: 'boutons' }, boutonJouer(f, 'Jouer en plein écran')),
    f.note ? el('p', { class: 'note' }, f.note) : null),
  el('button', { class: 'affiche', type: 'button', 'aria-label': `Jouer à ${f.titre}`, onclick: () => lancer(f) },
    el('img', { src: f.image, alt: '', width: 1280, height: 720 })))));

if (f.histoire?.length || f.infos?.length) sections.push(bande('terre', el('div', { class: 'deux' },
  el('div', { class: 'histoire' }, el('h2', {}, "L'histoire"), ...(f.histoire ?? []).map((t) => el('p', {}, t))),
  el('div', {}, el('h2', {}, 'Le jeu'),
    el('dl', { class: 'infos' }, ...(f.infos ?? []).map(([nom, valeur]) => el('div', {}, el('dt', {}, nom), el('dd', {}, valeur))))))));

if (f.captures?.length) sections.push(bande('', el('h2', {}, 'En images'),
  el('div', { class: 'galerie' }, ...f.captures.map((c) => el('figure', {},
    el('img', { src: c.image, alt: c.description ?? '', width: 1280, height: 720, loading: 'lazy' }),
    el('figcaption', {}, c.legende))))));

if (f.touches?.length) sections.push(bande('vert', el('h2', {}, 'Les touches'),
  el('table', { class: 'touches' },
    el('thead', {}, el('tr', {}, ...['Action', 'Clavier', 'Manette'].map((t) => el('th', { scope: 'col' }, t)))),
    el('tbody', {}, ...f.touches.map(([a, ...r]) => el('tr', {}, el('th', { scope: 'row' }, a), ...r.map((t) => el('td', {}, t)))))),
  f.noteTouches ? el('p', { class: 'note' }, f.noteTouches) : null));

document.querySelector('main').replaceChildren(...sections);
