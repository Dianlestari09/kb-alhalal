import {
  FALLBACK_ACTIVITIES,
  FALLBACK_ANNOUNCEMENTS,
  FALLBACK_FACILITIES,
  FALLBACK_GALLERY,
  FALLBACK_PROGRAMS,
  FALLBACK_SETTINGS,
  FALLBACK_TEAM,
} from '../data/fallback';
import { createPublicSupabaseClient } from './supabase';
import type {
  ActivityItem,
  AnnouncementItem,
  FacilityItem,
  GalleryItem,
  ProgramItem,
  SiteDataBundle,
  SiteSettings,
  TeamMember,
} from './types';

function mergeSettings(raw: Partial<SiteSettings> | null | undefined): SiteSettings {
  if (!raw) return FALLBACK_SETTINGS;
  return {
    ...FALLBACK_SETTINGS,
    ...raw,
    mission_items: Array.isArray(raw.mission_items)
      ? raw.mission_items
      : FALLBACK_SETTINGS.mission_items,
    operating_hours: Array.isArray(raw.operating_hours)
      ? raw.operating_hours
      : FALLBACK_SETTINGS.operating_hours,
  };
}

function filterActiveAnnouncements(items: AnnouncementItem[]): AnnouncementItem[] {
  const today = new Date().toISOString().slice(0, 10);
  return items
    .filter((item) => item.is_active && (!item.expires_at || item.expires_at >= today))
    .sort((a, b) => {
      if (a.is_pinned !== b.is_pinned) return a.is_pinned ? -1 : 1;
      if (a.published_at !== b.published_at) return b.published_at.localeCompare(a.published_at);
      return (a.sort_order ?? 0) - (b.sort_order ?? 0);
    });
}

export async function getPublicSiteData(): Promise<SiteDataBundle> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return {
      settings: FALLBACK_SETTINGS,
      team: FALLBACK_TEAM,
      programs: FALLBACK_PROGRAMS,
      activities: FALLBACK_ACTIVITIES,
      facilities: FALLBACK_FACILITIES,
      gallery: FALLBACK_GALLERY,
      announcements: filterActiveAnnouncements(FALLBACK_ANNOUNCEMENTS),
      source: 'fallback',
    };
  }

  try {
    const [
      settingsRes,
      teamRes,
      programsRes,
      activitiesRes,
      facilitiesRes,
      galleryRes,
      announcementsRes,
    ] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase
        .from('team_members')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('programs')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('activities')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('facilities')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('gallery_items')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('announcements')
        .select('*')
        .eq('is_active', true)
        .order('is_pinned', { ascending: false })
        .order('published_at', { ascending: false })
        .order('sort_order', { ascending: true }),
    ]);

    const coreHasError =
      settingsRes.error ||
      teamRes.error ||
      programsRes.error ||
      activitiesRes.error ||
      facilitiesRes.error ||
      galleryRes.error;

    if (coreHasError) {
      console.warn('Supabase query error, falling back to local data:', {
        settings: settingsRes.error?.message,
        team: teamRes.error?.message,
        programs: programsRes.error?.message,
        activities: activitiesRes.error?.message,
        facilities: facilitiesRes.error?.message,
        gallery: galleryRes.error?.message,
      });
      return {
        settings: FALLBACK_SETTINGS,
        team: FALLBACK_TEAM,
        programs: FALLBACK_PROGRAMS,
        activities: FALLBACK_ACTIVITIES,
        facilities: FALLBACK_FACILITIES,
        gallery: FALLBACK_GALLERY,
        announcements: filterActiveAnnouncements(FALLBACK_ANNOUNCEMENTS),
        source: 'fallback',
      };
    }

    // Jika tabel announcements belum dibuat di Supabase lama, tetap jalan pakai fallback tanpa menjatuhkan seluruh situs
    const announcements = announcementsRes.error
      ? (console.warn('Announcements table error, using fallback:', announcementsRes.error.message),
        filterActiveAnnouncements(FALLBACK_ANNOUNCEMENTS))
      : filterActiveAnnouncements((announcementsRes.data as AnnouncementItem[]) || []);

    return {
      settings: mergeSettings(settingsRes.data as Partial<SiteSettings> | null),
      team: (teamRes.data as TeamMember[])?.length ? (teamRes.data as TeamMember[]) : FALLBACK_TEAM,
      programs: (programsRes.data as ProgramItem[])?.length
        ? (programsRes.data as ProgramItem[])
        : FALLBACK_PROGRAMS,
      activities: (activitiesRes.data as ActivityItem[])?.length
        ? (activitiesRes.data as ActivityItem[])
        : FALLBACK_ACTIVITIES,
      facilities: (facilitiesRes.data as FacilityItem[])?.length
        ? (facilitiesRes.data as FacilityItem[])
        : FALLBACK_FACILITIES,
      gallery: (galleryRes.data as GalleryItem[])?.length
        ? (galleryRes.data as GalleryItem[])
        : FALLBACK_GALLERY,
      announcements,
      source: 'supabase',
    };
  } catch (err) {
    console.warn('Failed to fetch from Supabase, using fallback:', err);
    return {
      settings: FALLBACK_SETTINGS,
      team: FALLBACK_TEAM,
      programs: FALLBACK_PROGRAMS,
      activities: FALLBACK_ACTIVITIES,
      facilities: FALLBACK_FACILITIES,
      gallery: FALLBACK_GALLERY,
      announcements: filterActiveAnnouncements(FALLBACK_ANNOUNCEMENTS),
      source: 'fallback',
    };
  }
}

export async function getAnnouncementBySlug(
  slug: string
): Promise<{ settings: SiteSettings; item: AnnouncementItem | null; allItems: AnnouncementItem[] }> {
  const data = await getPublicSiteData();
  const item = data.announcements.find((a) => a.slug === slug) ?? null;
  return { settings: data.settings, item, allItems: data.announcements };
}

export function formatIndonesianDate(dateStr: string): string {
  if (!dateStr) return '';
  const parsed = new Date(`${dateStr.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export async function getActivityBySlug(
  slug: string
): Promise<{ settings: SiteSettings; item: ActivityItem | null; allItems: ActivityItem[] }> {
  const data = await getPublicSiteData();
  const item = data.activities.find((a) => a.slug === slug) ?? null;
  return { settings: data.settings, item, allItems: data.activities };
}

export async function getFacilityBySlug(
  slug: string
): Promise<{ settings: SiteSettings; item: FacilityItem | null; allItems: FacilityItem[] }> {
  const data = await getPublicSiteData();
  const item = data.facilities.find((f) => f.slug === slug) ?? null;
  return { settings: data.settings, item, allItems: data.facilities };
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function buildWhatsappUrl(number: string, message?: string): string {
  const digits = (number || '').replace(/\D/g, '');
  if (!digits) return '#kontak';
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const text = encodeURIComponent(message || 'Halo KB Al Halal');
  return `https://wa.me/${normalized}?text=${text}`;
}
