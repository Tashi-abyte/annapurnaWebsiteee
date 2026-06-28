// Mirrors backend-fastapi/app/schemas/*.py - keep these in sync if the
// backend response shapes change.

export type PostStatus = "draft" | "published";

export interface BlogPostListItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string | null;
}

export interface BlogPost extends BlogPostListItem {
  content: string;
  seo_title: string | null;
  seo_description: string | null;
  status: PostStatus;
  created_at: string;
  updated_at: string;
}

export interface BlogPostInput {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  cover_image_url?: string;
  seo_title?: string;
  seo_description?: string;
  status: PostStatus;
}

export type InquiryStatus = "new" | "in_progress" | "replied" | "closed";

export interface InquiryNote {
  id: number;
  note: string;
  created_at: string;
  admin_id: number | null;
}

export interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  service: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
  notes: InquiryNote[];
}

export interface AdminUser {
  id: number;
  email: string;
  name: string | null;
}
