import type { EstimateMode } from '../lib/estimate.ts';
import type { PhotoId } from './photos.ts';
import type { TownId } from './towns.ts';

export type TradeId = 'painter' | 'roofer' | 'contractor';

export interface Service {
  id: string;
  name: string;
  short: string;
  detail: string;
  includes: string[];
  photo: PhotoId;
}
export interface Review {
  name: string;
  date: string; // YYYY-MM
  stars: 1 | 2 | 3 | 4 | 5;
  service: string; // Service id
  text: string;
  reply?: string;
}
export interface ExtraField {
  id: string;
  label: string;
  options: string[];
  /** Shown when the visitor picks this option. */
  alert?: { on: string; text: string };
}
export interface Special {
  path: string;
  nav: string;
  title: string;
  text: string;
  cta: string;
  photo: PhotoId;
}
export interface Trade {
  id: TradeId;
  switchLabel: string;
  division: string;
  kind: string; // "painter" in running text
  phone: string;
  email: string;
  since: number;
  metaDescription: string;
  hero: { title: string; lead: string; photo: PhotoId; focus: string };
  facts: { big: string; small: string }[];
  servicesIntro: string;
  services: Service[];
  specials: Special[];
  process: { title: string; text: string }[];
  gallery: { photo: PhotoId; title: string; town: string; cat: string }[];
  reviews: Review[];
  about: {
    title: string;
    lead: string;
    story: string[];
    photo: PhotoId;
    promises: { title: string; text: string }[];
    team: { name: string; role: string; note: string }[];
  };
  faq: { group: string; q: string; a: string }[];
  commercial: {
    title: string;
    lead: string;
    photo: PhotoId;
    clients: { name: string; text: string }[];
    includes: string[];
  };
  quote: { lead: string; extras: ExtraField[]; uploadLabel: string; uploadHint: string; accept: string; detailsHint: string };
  estimate: { title: string; lead: string; note: string; modes: EstimateMode[] };
  towns: Record<TownId, string>;
}
