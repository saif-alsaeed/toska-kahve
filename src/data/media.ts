import type { PhotoMotif } from '../components/PhotoFrame';
import type { LocalizedText } from '../types';

export interface MediaAsset {
  id: string;
  /**
   * Drop real local files into /public/images/ and set src to e.g. "/images/hero.webp".
   * Set to null only when an asset is intentionally unavailable.
   */
  src: string | null;
  expectedPath: string;
  alt: LocalizedText;
  caption: LocalizedText;
  motif: PhotoMotif;
  branchTag?: string;
  aspectClass?: string;
}

/**
 * Centralized gallery & editorial photo registry for TOSKA KAHVE.
 * All current image paths point to optimized local WebP assets in /public/images/.
 */
export const EDITORIAL_MEDIA: Record<string, MediaAsset> = {
  hero: {
    id: 'hero',
    src: '/images/hero.webp',
    expectedPath: '/images/hero.webp',
    alt: {
      id: 'Interior dan suasana espresso bar Toska Kahve',
      en: 'Toska Kahve espresso bar interior and atmosphere',
    },
    caption: {
      id: 'Foto hero utama — ruang kedai atau seduhan',
      en: 'Hero photograph — café atmosphere or pour',
    },
    motif: 'hero',
  },
  story: {
    id: 'story',
    src: '/images/story.webp',
    expectedPath: '/images/story.webp',
    alt: {
      id: 'Cerita ruang dan budaya seduh Toska Kahve',
      en: 'Toska Kahve story and brewing craft',
    },
    caption: {
      id: 'Suasana kedai & detail ruang',
      en: 'Café space & brewing detail',
    },
    motif: 'roaster',
  },
  roaster: {
    id: 'roaster',
    src: '/images/roaster.webp',
    expectedPath: '/images/roaster.webp',
    alt: {
      id: 'Proses sangrai biji kopi di Roastery Bantul',
      en: 'Coffee roasting process at Bantul Roastery',
    },
    caption: {
      id: 'Proses sangrai di Bantul',
      en: 'Roasting session in Bantul',
    },
    motif: 'roaster',
  },
};

export const GALLERY_MEDIA: MediaAsset[] = [
  {
    id: 'gallery-1',
    src: '/images/gallery-bantul-rooftop.webp',
    expectedPath: '/images/gallery-bantul-rooftop.webp',
    alt: { id: 'Area tempat duduk Toska Kahve', en: 'Toska Kahve guest seating area' },
    caption: { id: 'Ruang untuk bekerja dan berbincang', en: 'A space to work and connect' },
    motif: 'rooftop',
    branchTag: 'Bantul',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-espresso-bar.webp',
    expectedPath: '/images/gallery-espresso-bar.webp',
    alt: { id: 'Meja bar espresso Toska Kahve', en: 'Toska Kahve espresso bar' },
    caption: { id: 'Espresso bar & seduhan pertama', en: 'Espresso bar & first pour' },
    motif: 'cup',
    branchTag: 'Bantul',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery-wates-space.webp',
    expectedPath: '/images/gallery-wates-space.webp',
    alt: { id: 'Interior Toska Kahve Wates', en: 'Toska Kahve Wates interior' },
    caption: { id: 'Ruang kerja tenang di Wates', en: 'Calm seating in Wates' },
    motif: 'building',
    branchTag: 'Wates',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery-filter-pour.webp',
    expectedPath: '/images/gallery-filter-pour.webp',
    alt: { id: 'Seduh manual filter coffee', en: 'Manual pour-over filter coffee' },
    caption: { id: 'Filter coffee manual brew', en: 'Manual pour-over ritual' },
    motif: 'roaster',
    branchTag: 'Bantul & Wates',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-5',
    src: '/images/gallery-signature-cup.webp',
    expectedPath: '/images/gallery-signature-cup.webp',
    alt: { id: 'Sajian kopi signature Toska Kahve', en: 'Toska Kahve signature coffee cup' },
    caption: { id: 'Es Kopi Toska & menu signature', en: 'Es Kopi Toska signature serve' },
    motif: 'cup',
    branchTag: 'Bantul & Wates',
    aspectClass: 'aspect-[4/3]',
  },
];

export const COMMUNITY_MEDIA_SLOTS: MediaAsset[] = [
  {
    id: 'community-1',
    src: '/images/community-1.webp',
    expectedPath: '/images/community-1.webp',
    alt: { id: 'Slot foto komunitas 1', en: 'Community photo slot 1' },
    caption: { id: 'Meja & cerita pengunjung', en: 'Guest tables & stories' },
    motif: 'cup',
  },
  {
    id: 'community-2',
    src: '/images/community-2.webp',
    expectedPath: '/images/community-2.webp',
    alt: { id: 'Slot foto komunitas 2', en: 'Community photo slot 2' },
    caption: { id: 'Momen ngopi bersama', en: 'Shared coffee moments' },
    motif: 'rooftop',
  },
  {
    id: 'community-3',
    src: '/images/community-3.webp',
    expectedPath: '/images/community-3.webp',
    alt: { id: 'Slot foto komunitas 3', en: 'Community photo slot 3' },
    caption: { id: 'Sudut kerja remote', en: 'Remote work corners' },
    motif: 'building',
  },
  {
    id: 'community-4',
    src: '/images/community-4.webp',
    expectedPath: '/images/community-4.webp',
    alt: { id: 'Slot foto komunitas 4', en: 'Community photo slot 4' },
    caption: { id: 'Sajian favorit pelanggan', en: 'Guest favorite pours' },
    motif: 'plate',
  },
];
