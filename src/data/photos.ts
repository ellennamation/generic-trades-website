import type { ImageMetadata } from 'astro';

/** Every photo is free to use under the Unsplash License. See PHOTO_CREDITS.md. */
export const photos = {
  'painter-siding': { alt: 'Painter on a porch roof prepping a window on a gray house', by: 'Matt Adams', id: 'Rh1FunvzXVM' },
  'roller-wall': { alt: 'Hand rolling fresh paint onto an interior wall', by: 'Andrew Itaga', id: 'rMVjOX8nm2U' },
  'living-green': { alt: 'Living room with a deep green accent wall and a tan leather sofa', by: 'Kara Eads', id: 'L7EwHkq1B2s' },
  'cabinets-blue': { alt: 'Kitchen with slate blue cabinets and a butcher block counter', by: 'Vincent Erhart', id: '4HGZ2UjtVxE' },
  'bedroom-navy': { alt: 'Bedroom with navy walls and white bedding', by: 'MD Shahareyar Yunus', id: '79BstdhHQvY' },
  'house-craftsman': { alt: 'Craftsman bungalow with sage siding and cream trim', by: 'Roger Starnes Sr', id: '7bNemZ5dCWY' },
  'house-blue-shutters': { alt: 'Two-story blue house with red shutters and white trim', by: 'Eric Ardito', id: 'luiRjaNEb1A' },
  'door-violet': { alt: 'Violet front door with an arched window on white siding', by: 'Megan Lee', id: '16P7CndKsLs' },
  'kitchen-white': { alt: 'Kitchen with white cabinets and warm under-cabinet lighting', by: 'Clay Elliot', id: '1by_GbwEMwc' },
  'office-open': { alt: 'Open office with white walls and rows of desks', by: 'Adolfo Félix', id: 'PG8NyM_Mcts' },
  'bathroom-tub': { alt: 'Bathroom with a freestanding tub and a double wood vanity', by: 'GoodLifeConstruction', id: 'p9A8tpM93Hk' },
  'roof-crew': { alt: 'Two roofers in safety harnesses working on a dark roof', by: 'Raze Solar', id: 'MyBBMM317A4' },
  'roof-shingling': { alt: 'Roofer in a harness working on asphalt shingles', by: 'Raze Solar', id: 'eFOkg4ZMiBs' },
  'roof-gable': { alt: 'Gray shingle roof with a trimmed triangular gable', by: 'Yucel M', id: 'TnhkSNZPXd8' },
  'roof-brick-home': { alt: 'Brick home with several steep brown shingle gables', by: 'Will Haddock', id: 'rmIPODeK8WM' },
  'roof-cedar': { alt: 'Rows of weathered cedar shingles', by: 'Austin Walker', id: 'l3lQZ4m9GEE' },
  'roof-metal-dormer': { alt: 'White farmhouse with a gray standing seam metal roof and dormer', by: 'Meg', id: 'YldJ2NIz1Yo' },
  'roof-metal-dark': { alt: 'Dark ribbed metal roofline against a cloudy sky', by: 'Ryunosuke Kikuno', id: 'Mu9uo42SXEY' },
  'storm-road': { alt: 'Shelf cloud from a storm rolling over a prairie highway', by: 'Raychel Sanner', id: 'cswvKS59E90' },
  'plan-review': { alt: 'Builder and homeowner reviewing plans inside a framed house', by: 'Jennifer Kalenberg', id: 'I2xful3KukU' },
  'roof-framing': { alt: 'Wood roof trusses on a new addition under a blue sky', by: 'Troy Mortier', id: 'kkdfOe0iRu8' },
  'miter-saw': { alt: 'Carpenter cutting trim on a miter saw inside a home', by: 'Annie Gray', id: 'WEWTGkPUVT0' },
  'basement-stairs': { alt: 'Finished basement with wood floors, a built-in desk and open stairs', by: 'Point3D Commercial Imaging', id: 'Tb4bUf6z9gI' },
  'kitchen-island': { alt: 'Remodeled kitchen with a dark wood island and leather bar stools', by: 'Smart Renovations', id: 'Sfz7eEMpR7s' },
  'deck-house': { alt: 'Blue two-story house with a wide wood deck and pergola', by: 'Genuine Texas Exteriors', id: 'wgYa2XEfnH8' },
} as const;

export type PhotoId = keyof typeof photos;

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export function photoFile(id: PhotoId): ImageMetadata {
  const f = files[`../assets/photos/${id}.jpg`];
  if (!f) throw new Error(`Missing photo: ${id}`);
  return f.default;
}
