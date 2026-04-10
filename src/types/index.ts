export type Role = 'reader' | 'author' | 'admin';

export interface Profile {
  id: string; // auth user id (uuid)
  displayName: string;
  createdAt: string;
}

export interface PostStatus {
  state: 'published' | 'draft';
}

export interface Post {
  id: string; // uuid
  slug: string; // unique index
  author_id?: string; // fk profiles.id (optional for public feed)
  title: string;
  summary?: string; // listede gösterilecek kısa özet
  content?: string; // 1000 karakter limiti (optional for public feed)
  status: 'published' | 'draft';
  created_at: string;
  updated_at: string;
  profiles?: {
    display_name: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: Role;
  createdAt: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail?: string;
  content: string;
  createdAt: string;
  approved: boolean;
}

// Auth related types
export interface AuthUser {
  id: string;
  email: string;
  user_metadata: {
    displayName?: string;
  };
}

export interface Session {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  token_type: string;
  user: AuthUser;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  displayName: string;
}

export interface PostForm {
  title: string;
  summary?: string;
  content: string;
  status: 'published' | 'draft';
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
