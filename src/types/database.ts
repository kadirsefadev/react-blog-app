export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          created_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          slug: string;
          author_id: string;
          title: string;
          summary: string | null;
          content: string;
          status: 'published' | 'draft';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          author_id: string;
          title: string;
          summary?: string | null;
          content: string;
          status?: 'published' | 'draft';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          author_id?: string;
          title?: string;
          summary?: string | null;
          content?: string;
          status?: 'published' | 'draft';
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
