export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      hero_content: {
        Row: {
          id: number
          headline: string
          subheadline: string
          primary_button_text: string
          secondary_button_text: string
          image_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          headline: string
          subheadline: string
          primary_button_text: string
          secondary_button_text: string
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          headline?: string
          subheadline?: string
          primary_button_text?: string
          secondary_button_text?: string
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      feature_cards: {
        Row: {
          id: number
          title: string
          description: string
          image_url: string | null
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          title: string
          description: string
          image_url?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          title?: string
          description?: string
          image_url?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      highlight_cards: {
        Row: {
          id: number
          title: string
          description: string
          image_url: string | null
          variant: 'default' | 'small' | 'wide' | 'full'
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          title: string
          description: string
          image_url?: string | null
          variant?: 'default' | 'small' | 'wide' | 'full'
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          title?: string
          description?: string
          image_url?: string | null
          variant?: 'default' | 'small' | 'wide' | 'full'
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      featured_content: {
        Row: {
          id: number
          title: string
          description: string
          cta_text: string
          image_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          title: string
          description: string
          cta_text: string
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          title?: string
          description?: string
          cta_text?: string
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      footer_links: {
        Row: {
          id: number
          label: string
          href: string | null
          display_order: number
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: number
          label: string
          href?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: number
          label?: string
          href?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
