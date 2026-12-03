import type { CollectionEntry } from 'astro:content';

// Ordre d'affichage du blog : l'actualité d'abord, puis les spécialités de l'entreprise.
// Un article absent de la liste passe après, du plus récent au plus ancien.
const ORDRE = [
  'nouveau-dpe-2027-maison-chauffee-electricite',
  'condensation-moisissure-murs-hiver',
  'demarchage-hydrofuge-toiture-arnaque',
  'changer-fenetres-en-hiver',
  'cloison-placo-bureau-teletravail',
  'demoussage-toiture-hiver-ou-printemps',
  'maison-a-renover-par-ou-commencer',
  'sol-vinyle-ou-parquet-flottant',
  'tendances-cuisine-2027-avant-la-pose',
  'dressing-sous-pente-petite-chambre',
];

export const ordreBlog = (posts: CollectionEntry<'blog'>[]) =>
  [...posts].sort((a, b) => {
    const ia = ORDRE.indexOf(a.id);
    const ib = ORDRE.indexOf(b.id);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib);
    return b.data.published.getTime() - a.data.published.getTime();
  });
