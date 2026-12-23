export interface OperatingHour {
  day: string;
  time: string;
}

export interface InfoCard {
  icon: string;
  title: string;
  body: string;
}

export interface GalleryPhoto {
  url: string;
  caption: string;
}

export interface SiteSettings {
  id: number;
  site_name: string;
  short_name: string;
  tagline: string;
  hero_badge: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string;
  hero_cta_label: string;
  hero_cta_href: string;
  about_title: string;
  about_body: string;
  vision_title: string;
  vision_body: string;
  mission_items: string[];
  accreditation_grade: string;
  accreditation_title: string;
  accreditation_status: string;
  accreditation_body: string;
  operating_hours: OperatingHour[];
  address: string;
  maps_embed_url: string;
  maps_link_url: string;
  whatsapp_number: string;
  whatsapp_message: string;
  email: string;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  footer_description: string;
  footer_copyright: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  og_image_url: string;
  updated_at?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  photo_url: string;
  is_leader: boolean;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface DetailContentItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  short_description: string;
  full_description: string;
  icon: string;
  cover_image_url: string;
  info_cards: InfoCard[];
  highlights_title: string;
  highlights: string[];
  gallery: GalleryPhoto[];
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export type ActivityItem = DetailContentItem;
export type FacilityItem = DetailContentItem;

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image_url: string;
  alt_text: string;
  sort_order: number;
  is_featured: boolean;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AnnouncementItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  image_url: string;
  is_pinned: boolean;
  published_at: string;
  expires_at: string | null;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface SiteDataBundle {
  settings: SiteSettings;
  team: TeamMember[];
  programs: ProgramItem[];
  activities: ActivityItem[];
  facilities: FacilityItem[];
  gallery: GalleryItem[];
  announcements: AnnouncementItem[];
  source: 'supabase' | 'fallback';
}
