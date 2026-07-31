export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      craving_sessions: {
        Row: {
          id: string;
          client_id: string;
          user_id: string;
          food_id: string;
          food_label: string;
          hunger_before: number;
          craving_before: number;
          hunger_after: number | null;
          craving_after: number | null;
          context: string | null;
          outcome: Database["public"]["Enums"]["craving_outcome"];
          intervention_seconds: number;
          mission_rounds: number;
          order_amount: number | null;
          avoided_amount: number | null;
          distortion_preset: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          user_id: string;
          food_id: string;
          food_label: string;
          hunger_before: number;
          craving_before: number;
          hunger_after?: number | null;
          craving_after?: number | null;
          context?: string | null;
          outcome: Database["public"]["Enums"]["craving_outcome"];
          intervention_seconds?: number;
          mission_rounds?: number;
          order_amount?: number | null;
          avoided_amount?: number | null;
          distortion_preset?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["craving_sessions"]["Insert"]
        >;
        Relationships: [];
      };
      food_requests: {
        Row: {
          id: string;
          user_id: string;
          food_name: string;
          status: string;
          reviewer_note: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          food_name: string;
          status?: string;
          reviewer_note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["food_requests"]["Insert"]
        >;
        Relationships: [];
      };
      fake_delivery_reviews: {
        Row: {
          id: string;
          user_id: string;
          store_id: string;
          store_name: string;
          food_id: string;
          food_label: string;
          reason: string;
          nickname: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          store_id: string;
          store_name: string;
          food_id: string;
          food_label: string;
          reason: string;
          nickname: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["fake_delivery_reviews"]["Insert"]
        >;
        Relationships: [];
      };
      fake_delivery_review_reactions: {
        Row: {
          review_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: {
          review_id: string;
          user_id: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["fake_delivery_review_reactions"]["Insert"]
        >;
        Relationships: [];
      };
      fake_delivery_review_reports: {
        Row: {
          review_id: string;
          user_id: string;
          reason: string;
          created_at: string;
        };
        Insert: {
          review_id: string;
          user_id: string;
          reason: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["fake_delivery_review_reports"]["Insert"]
        >;
        Relationships: [];
      };
      intervention_cards: {
        Row: {
          id: string;
          title: string;
          body: string;
          action_type: string;
          context_tags: string[];
          weight: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          body: string;
          action_type: string;
          context_tags?: string[];
          weight?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["intervention_cards"]["Insert"]
        >;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          timezone: string;
          locale: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          timezone?: string;
          locale?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
        Relationships: [];
      };
      user_preferences: {
        Row: {
          user_id: string;
          quiet_mode: boolean;
          reduced_motion: boolean;
          haptics_enabled: boolean;
          sound_enabled: boolean;
          scale_mode: string;
          reminder_enabled: boolean;
          reminder_time: string | null;
          disabled_filters: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          quiet_mode?: boolean;
          reduced_motion?: boolean;
          haptics_enabled?: boolean;
          sound_enabled?: boolean;
          scale_mode?: string;
          reminder_enabled?: boolean;
          reminder_time?: string | null;
          disabled_filters?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["user_preferences"]["Insert"]
        >;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      craving_outcome: "eat" | "passed" | "unsure";
    };
    CompositeTypes: Record<string, never>;
  };
};
