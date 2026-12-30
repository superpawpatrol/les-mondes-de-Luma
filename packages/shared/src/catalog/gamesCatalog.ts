import { z } from 'zod';

export const CatalogDomainSchema = z.enum(['nombres', 'mots', 'sciences', 'arts']);
export type CatalogDomain = z.infer<typeof CatalogDomainSchema>;

export const CatalogClusterSchema = z.enum([
  'nord_ouest',
  'centre',
  'nord_est',
  'sud_ouest',
  'sud_est',
]);
export type CatalogCluster = z.infer<typeof CatalogClusterSchema>;

export const CatalogGameSchema = z.object({
  id: z.string().regex(/^J(0[1-9]|1[0-9]|2[0-2])$/),
  title: z.string().min(3),
  icon: z.string().min(1),
  domain: CatalogDomainSchema,
  cluster: CatalogClusterSchema,
  playable: z.enum(['J01', 'J02', 'J03']).optional(),
});
export type CatalogGame = z.infer<typeof CatalogGameSchema>;

export const LUMA_CATALOG_22: readonly CatalogGame[] = z
  .array(CatalogGameSchema)
  .length(22)
  .parse([
    { id: 'J01', title: 'L’Archipel des Nombres', icon: '🏝️', domain: 'nombres', cluster: 'sud_ouest', playable: 'J01' },
    { id: 'J02', title: 'Le Royaume des Calculs', icon: '⚙️', domain: 'nombres', cluster: 'sud_ouest', playable: 'J02' },
    { id: 'J03', title: 'La Pâtisserie des Fractions', icon: '🥧', domain: 'nombres', cluster: 'sud_ouest', playable: 'J03' },
    { id: 'J04', title: 'Les Architectes du Cristal', icon: '💎', domain: 'nombres', cluster: 'sud_ouest' },
    { id: 'J05', title: 'Le Comptoir des Mesures', icon: '⚖️', domain: 'nombres', cluster: 'sud_ouest' },
    { id: 'J06', title: 'Les Détectives de Minuit', icon: '🔍', domain: 'mots', cluster: 'nord_ouest' },
    { id: 'J07', title: 'La Forêt des Syllabes', icon: '🌳', domain: 'mots', cluster: 'nord_ouest' },
    { id: 'J08', title: 'Le Château des Mots', icon: '🏰', domain: 'mots', cluster: 'nord_ouest' },
    { id: 'J09', title: 'Les Gardiens du Temps', icon: '⏳', domain: 'sciences', cluster: 'centre' },
    { id: 'J10', title: 'L’Académie des Explorateurs', icon: '🎈', domain: 'sciences', cluster: 'centre' },
    { id: 'J11', title: 'L’Observatoire des Nuages', icon: '🔭', domain: 'sciences', cluster: 'centre' },
    { id: 'J12', title: 'La Gazette des Lucioles', icon: '✨', domain: 'sciences', cluster: 'centre' },
    { id: 'J13', title: 'Le Laboratoire des Saisons', icon: '🌿', domain: 'sciences', cluster: 'centre' },
    { id: 'J14', title: 'Les Archives du Sablier', icon: '📜', domain: 'sciences', cluster: 'sud_est' },
    { id: 'J15', title: 'Les Cartographes du Vent', icon: '🧭', domain: 'sciences', cluster: 'sud_est' },
    { id: 'J16', title: 'Le Conseil des Îles', icon: '🏛️', domain: 'sciences', cluster: 'sud_est' },
    { id: 'J17', title: 'Le Jardin des Liens', icon: '🌱', domain: 'sciences', cluster: 'sud_est' },
    { id: 'J18', title: 'Le Port des Langues', icon: '⛵', domain: 'mots', cluster: 'nord_ouest' },
    { id: 'J19', title: 'Le Musée des Couleurs', icon: '🎨', domain: 'arts', cluster: 'nord_est' },
    { id: 'J20', title: 'L’Orchestre des Échos', icon: '🎵', domain: 'arts', cluster: 'nord_est' },
    { id: 'J21', title: 'La Caravane en Mouvement', icon: '🏕️', domain: 'arts', cluster: 'nord_est' },
    { id: 'J22', title: 'La Fabrique des Automates', icon: '🤖', domain: 'arts', cluster: 'nord_est' },
  ]);
