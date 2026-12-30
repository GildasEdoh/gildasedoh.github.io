// Partagé par toutes les pages : fabriquer des éléments, lire une fiche, lancer un jeu.
export const ICONE_JOUER = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l14 8-14 8z"/></svg>';

export function el(balise, attributs = {}, ...enfants) {
  const e = document.createElement(balise);
  for (const [k, v] of Object.entries(attributs)) {
    if (k === 'onclick') e.addEventListener('click', v);
    else e.setAttribute(k, v);
  }
  e.append(...enfants.filter((x) => x != null));
  return e;
}

export function boutonJouer(fiche, texte = 'Jouer') {
  const b = el('button', { class: 'bouton', type: 'button', onclick: () => lancer(fiche) });
  b.innerHTML = ICONE_JOUER;
  b.append(texte);
  return b;
}

export async function lireFiche(dossier) {
  const r = await fetch(`/jeux/${dossier}/fiche.json`, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`Fiche introuvable : ${dossier}`);
  return { ...(await r.json()), dossier };
}

let ouvert = null;

// Ouvre le jeu par-dessus la page, puis demande le plein écran.
// Si le navigateur refuse le plein écran, le jeu remplit quand même la fenêtre.
export function lancer(fiche) {
  if (ouvert) return;
  const retour = document.activeElement;
  const plein = () => {
    if (!boite.requestFullscreen) return;
    boite.requestFullscreen({ navigationUI: 'hide' })
      // Laisse la touche Échap au jeu (menu Pause) quand le navigateur le permet.
      .then(() => navigator.keyboard?.lock?.(['Escape']))
      .catch(() => {})
      .finally(() => cadre?.focus());
  };
  let cadre = null;
  const charger = () => {
    cadre = el('iframe', {
      src: `/jeux/${fiche.dossier}/jouer/index.html`, title: fiche.titre,
      allow: 'fullscreen; gamepad; autoplay; keyboard-lock',
    });
    cadre.addEventListener('load', () => cadre.focus());
    boite.append(cadre);
    plein();
  };
  const barre = el('div', { class: 'barre' }, el('b', {}, fiche.titre));
  if (document.fullscreenEnabled) barre.append(el('button', { type: 'button', onclick: plein }, 'Plein écran'));
  barre.append(el('button', { type: 'button', onclick: () => history.back() }, 'Quitter'));
  const boite = el('div', { class: 'jeu', role: 'dialog', 'aria-modal': 'true', 'aria-label': fiche.titre }, barre);

  document.body.append(boite);
  document.body.classList.add('joue');
  history.pushState({ jeu: fiche.dossier }, '');
  ouvert = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    boite.remove();
    document.body.classList.remove('joue');
    ouvert = null;
    retour?.focus?.();
  };

  const tactile = matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (fiche.clavierRequis && tactile) {
    const avis = el('div', { class: 'avis' },
      el('p', {}, `${fiche.titre} se joue au clavier ou à la manette. Le mieux est d'ouvrir cette page sur un ordinateur.`),
      el('button', { class: 'bouton', type: 'button', onclick: () => { avis.remove(); charger(); } }, 'Lancer quand même'));
    boite.append(avis);
  } else charger();
}

// Le bouton « Précédent » du navigateur ferme le jeu, sans quitter le site.
addEventListener('popstate', () => ouvert?.());
