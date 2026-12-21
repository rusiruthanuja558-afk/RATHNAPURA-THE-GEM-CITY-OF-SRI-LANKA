import {
  AttractionCategory,
  AttractionItem,
  AttractionScope,
  GalleryCategory,
  GalleryItem,
  Language,
} from '../types/content';

export const STORAGE_LANG_KEY = 'rathnapura_guide_lang';

export function normalizeLanguage(raw: string | null | undefined): Language {
  return raw === 'si' ? 'si' : 'en';
}

export function filterAttractions(
  items: AttractionItem[],
  scope: 'all' | AttractionScope,
  query = '',
  category: 'all' | AttractionCategory = 'all'
): AttractionItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (scope !== 'all' && item.scope !== scope) return false;
    if (category !== 'all' && item.category !== category) return false;
    if (!q) return true;
    return (
      item.name.en.toLowerCase().includes(q) ||
      item.name.si.toLowerCase().includes(q) ||
      item.location.en.toLowerCase().includes(q) ||
      item.location.si.toLowerCase().includes(q) ||
      item.summary.en.toLowerCase().includes(q)
    );
  });
}

export function filterGallery(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function buildDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${lat},${lng}`
  )}`;
}

export function buildMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function validateContactForm(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): { valid: boolean; errors: Partial<Record<'name' | 'email' | 'message', string>> } {
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'name_required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'email_invalid';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'message_short';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
