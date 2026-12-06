// Generated, do not edit. From the repo root, with the local db started from main's migrations:
//   npx supabase@3.0.0 db start
//   npx supabase@3.0.0 gen types typescript --local --schema public > /tmp/db.raw.ts
//   { head -n 6 app/src/data/database.types.ts; cat /tmp/db.raw.ts; } > /tmp/db.ts && mv /tmp/db.ts app/src/data/database.types.ts
//   (cd app && npx oxfmt src/data/database.types.ts)
// Regenerate after any migration change.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      activities: {
        Row: {
          created_at: string;
          id: string;
          merged_into_id: string | null;
          name: string;
          status: Database["public"]["Enums"]["activity_status"];
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          merged_into_id?: string | null;
          name: string;
          status?: Database["public"]["Enums"]["activity_status"];
          updated_at?: string;
          user_id?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          merged_into_id?: string | null;
          name?: string;
          status?: Database["public"]["Enums"]["activity_status"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "activities_merged_into_id_fkey";
            columns: ["merged_into_id"];
            isOneToOne: false;
            referencedRelation: "activities";
            referencedColumns: ["id"];
          },
        ];
      };
      activity_targets: {
        Row: {
          activity_id: string;
          category_id: string | null;
          id: string;
          minutes: number;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          activity_id: string;
          category_id?: string | null;
          id?: string;
          minutes: number;
          user_id?: string;
        };
        Update: {
          activity_id?: string;
          category_id?: string | null;
          id?: string;
          minutes?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "activity_targets_activity_id_fkey";
            columns: ["activity_id"];
            isOneToOne: false;
            referencedRelation: "activities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "activity_targets_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          description: string;
          id: string;
          name: string;
          status: Database["public"]["Enums"]["category_status"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          description: string;
          id?: string;
          name: string;
          status?: Database["public"]["Enums"]["category_status"];
          user_id?: string;
        };
        Update: {
          description?: string;
          id?: string;
          name?: string;
          status?: Database["public"]["Enums"]["category_status"];
          user_id?: string;
        };
        Relationships: [];
      };
      coach_notes: {
        Row: {
          body: string;
          created_at: string;
          id: string;
          source: Database["public"]["Enums"]["tag_source"];
          user_id: string;
          week_start: string | null;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          created_at?: string;
          id?: string;
          source: Database["public"]["Enums"]["tag_source"];
          user_id?: string;
          week_start?: string | null;
        };
        Update: {
          body?: string;
          created_at?: string;
          id?: string;
          source?: Database["public"]["Enums"]["tag_source"];
          user_id?: string;
          week_start?: string | null;
        };
        Relationships: [];
      };
      entries: {
        Row: {
          activity_source: Database["public"]["Enums"]["tag_source"] | null;
          category_id: string | null;
          created_at: string;
          ended_at: string;
          form_opened_at: string;
          id: string;
          started_at: string;
          suggested_category_id: string | null;
          tag_attempts: number;
          tag_source: Database["public"]["Enums"]["tag_source"] | null;
          tagged_at: string | null;
          tagging_gave_up_at: string | null;
          text: string;
          time_zone: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          activity_source?: Database["public"]["Enums"]["tag_source"] | null;
          category_id?: string | null;
          created_at?: string;
          ended_at: string;
          form_opened_at: string;
          id: string;
          started_at: string;
          suggested_category_id?: string | null;
          tag_attempts?: number;
          tag_source?: Database["public"]["Enums"]["tag_source"] | null;
          tagged_at?: string | null;
          tagging_gave_up_at?: string | null;
          text: string;
          time_zone: string;
          updated_at?: string;
          user_id?: string;
        };
        Update: {
          activity_source?: Database["public"]["Enums"]["tag_source"] | null;
          category_id?: string | null;
          created_at?: string;
          ended_at?: string;
          form_opened_at?: string;
          id?: string;
          started_at?: string;
          suggested_category_id?: string | null;
          tag_attempts?: number;
          tag_source?: Database["public"]["Enums"]["tag_source"] | null;
          tagged_at?: string | null;
          tagging_gave_up_at?: string | null;
          text?: string;
          time_zone?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "entries_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "entries_suggested_category_id_fkey";
            columns: ["suggested_category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      entry_activities: {
        Row: {
          activity_id: string;
          created_at: string;
          entry_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          activity_id: string;
          created_at?: string;
          entry_id: string;
          user_id: string;
        };
        Update: {
          activity_id?: string;
          created_at?: string;
          entry_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "entry_activities_activity_id_fkey";
            columns: ["activity_id"];
            isOneToOne: false;
            referencedRelation: "activities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "entry_activities_entry_id_fkey";
            columns: ["entry_id"];
            isOneToOne: false;
            referencedRelation: "entries";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "entry_activities_entry_id_fkey";
            columns: ["entry_id"];
            isOneToOne: false;
            referencedRelation: "nfr_report";
            referencedColumns: ["id"];
          },
        ];
      };
      insight_runs: {
        Row: {
          error: string | null;
          finished_at: string | null;
          id: string;
          input_tokens: number | null;
          model: string | null;
          output_tokens: number | null;
          started_at: string;
          status: string;
          trigger: string;
          user_id: string;
          week_start: string;
        };
        ComputedFields: never;
        Insert: {
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          input_tokens?: number | null;
          model?: string | null;
          output_tokens?: number | null;
          started_at?: string;
          status?: string;
          trigger: string;
          user_id: string;
          week_start: string;
        };
        Update: {
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          input_tokens?: number | null;
          model?: string | null;
          output_tokens?: number | null;
          started_at?: string;
          status?: string;
          trigger?: string;
          user_id?: string;
          week_start?: string;
        };
        Relationships: [];
      };
      insights: {
        Row: {
          acted_at: string | null;
          active_until: string | null;
          detail: string;
          dismiss_reason: string | null;
          entry_ids: string[];
          evidence: NonNullable<Json>;
          facts: NonNullable<Json>;
          finding: string;
          generated_at: string;
          id: string;
          kind: string;
          may_not_apply: string | null;
          metric: NonNullable<Json>;
          rank: number;
          result: Json | null;
          score: number;
          status: Database["public"]["Enums"]["insight_status"];
          subject_key: string;
          text_source: string;
          try_this: string;
          user_id: string;
          week_start: string;
        };
        ComputedFields: never;
        Insert: {
          acted_at?: string | null;
          active_until?: string | null;
          detail: string;
          dismiss_reason?: string | null;
          entry_ids?: string[];
          evidence: NonNullable<Json>;
          facts: NonNullable<Json>;
          finding: string;
          generated_at?: string;
          id?: string;
          kind: string;
          may_not_apply?: string | null;
          metric: NonNullable<Json>;
          rank: number;
          result?: Json | null;
          score: number;
          status?: Database["public"]["Enums"]["insight_status"];
          subject_key?: string;
          text_source: string;
          try_this: string;
          user_id?: string;
          week_start: string;
        };
        Update: {
          acted_at?: string | null;
          active_until?: string | null;
          detail?: string;
          dismiss_reason?: string | null;
          entry_ids?: string[];
          evidence?: NonNullable<Json>;
          facts?: NonNullable<Json>;
          finding?: string;
          generated_at?: string;
          id?: string;
          kind?: string;
          may_not_apply?: string | null;
          metric?: NonNullable<Json>;
          rank?: number;
          result?: Json | null;
          score?: number;
          status?: Database["public"]["Enums"]["insight_status"];
          subject_key?: string;
          text_source?: string;
          try_this?: string;
          user_id?: string;
          week_start?: string;
        };
        Relationships: [];
      };
      notifications_sent: {
        Row: {
          about: string;
          kind: Database["public"]["Enums"]["notification_kind"];
          sent_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          about: string;
          kind: Database["public"]["Enums"]["notification_kind"];
          sent_at?: string;
          user_id: string;
        };
        Update: {
          about?: string;
          kind?: Database["public"]["Enums"]["notification_kind"];
          sent_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      plan_blocks: {
        Row: {
          created_at: string;
          ends: string;
          id: string;
          on_date: string | null;
          starts: string;
          text: string;
          user_id: string;
          weekday: number | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          ends: string;
          id?: string;
          on_date?: string | null;
          starts: string;
          text: string;
          user_id?: string;
          weekday?: number | null;
        };
        Update: {
          created_at?: string;
          ends?: string;
          id?: string;
          on_date?: string | null;
          starts?: string;
          text?: string;
          user_id?: string;
          weekday?: number | null;
        };
        Relationships: [];
      };
      plan_skips: {
        Row: {
          block_id: string;
          on_date: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          block_id: string;
          on_date: string;
          user_id?: string;
        };
        Update: {
          block_id?: string;
          on_date?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "plan_skips_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "plan_blocks";
            referencedColumns: ["id"];
          },
        ];
      };
      push_subscriptions: {
        Row: {
          auth: string;
          endpoint: string;
          id: string;
          p256dh: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          auth: string;
          endpoint: string;
          id?: string;
          p256dh: string;
          user_id?: string;
        };
        Update: {
          auth?: string;
          endpoint?: string;
          id?: string;
          p256dh?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      settings: {
        Row: {
          heads_up_minutes: number;
          nudge_gap_hours: number;
          plan_weekdays: number[];
          quiet_end: string;
          quiet_start: string;
          time_zone: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          heads_up_minutes?: number;
          nudge_gap_hours?: number;
          plan_weekdays?: number[];
          quiet_end?: string;
          quiet_start?: string;
          time_zone?: string | null;
          user_id?: string;
        };
        Update: {
          heads_up_minutes?: number;
          nudge_gap_hours?: number;
          plan_weekdays?: number[];
          quiet_end?: string;
          quiet_start?: string;
          time_zone?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
      week_summaries: {
        Row: {
          as_of: string;
          computed_at: string;
          facts: NonNullable<Json>;
          logged_days: number;
          time_zone: string;
          user_id: string;
          week_start: string;
        };
        ComputedFields: never;
        Insert: {
          as_of: string;
          computed_at?: string;
          facts: NonNullable<Json>;
          logged_days: number;
          time_zone: string;
          user_id?: string;
          week_start: string;
        };
        Update: {
          as_of?: string;
          computed_at?: string;
          facts?: NonNullable<Json>;
          logged_days?: number;
          time_zone?: string;
          user_id?: string;
          week_start?: string;
        };
        Relationships: [];
      };
      weekly_reviews: {
        Row: {
          done_at: string;
          next_change: string | null;
          user_id: string;
          week_start: string;
        };
        ComputedFields: never;
        Insert: {
          done_at?: string;
          next_change?: string | null;
          user_id?: string;
          week_start: string;
        };
        Update: {
          done_at?: string;
          next_change?: string | null;
          user_id?: string;
          week_start?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      nfr_report: {
        Row: {
          created_at: string;
          gave_up: boolean | null;
          id: string;
          save_delay: string | null;
          tag_delay: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string | null;
          gave_up?: never;
          id?: string | null;
          save_delay?: never;
          tag_delay?: never;
          user_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          gave_up?: never;
          id?: string | null;
          save_delay?: never;
          tag_delay?: never;
          user_id?: string | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      accept_insight: { Args: { p_id: string }; Returns: Json };
      activity_slots: {
        Args: Record<PropertyKey, never>;
        Returns: {
          activity_id: string;
          dow: number;
          hour: number;
          n: number;
        }[];
      };
      approve_category: { Args: { category_id: string }; Returns: Json };
      claim_due_notifications: {
        Args: { p_now?: string };
        Returns: {
          about: string;
          kind: Database["public"]["Enums"]["notification_kind"];
          sent_at: string;
          user_id: string;
        }[];
        SetofOptions: {
          from: "*";
          to: "notifications_sent";
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      cut_long_activity_names: { Args: Record<PropertyKey, never>; Returns: undefined };
      delete_plan_block: {
        Args: { p_date: string; p_id: string; p_scope: string };
        Returns: undefined;
      };
      dismiss_insight: { Args: { p_id: string; p_reason?: string }; Returns: Json };
      edit_plan_block: {
        Args: {
          p_date: string;
          p_ends: string;
          p_id: string;
          p_scope: string;
          p_starts: string;
          p_text: string;
        };
        Returns: Json;
      };
      entry_json: { Args: { p_entry_id: string; p_user_id: string }; Returns: Json };
      insight_json: { Args: { p_id: string; p_user_id: string }; Returns: Json };
      keep_change: { Args: { p_id: string }; Returns: Json };
      local_monday: { Args: { p_user_id: string }; Returns: string };
      lock_insight: {
        Args: { p_id: string; p_user_id: string };
        Returns: {
          acted_at: string | null;
          active_until: string | null;
          detail: string;
          dismiss_reason: string | null;
          entry_ids: string[];
          evidence: NonNullable<Json>;
          facts: NonNullable<Json>;
          finding: string;
          generated_at: string;
          id: string;
          kind: string;
          may_not_apply: string | null;
          metric: NonNullable<Json>;
          rank: number;
          result: Json | null;
          score: number;
          status: Database["public"]["Enums"]["insight_status"];
          subject_key: string;
          text_source: string;
          try_this: string;
          user_id: string;
          week_start: string;
        };
        SetofOptions: {
          from: "*";
          to: "insights";
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      merge_activity: { Args: { p_from: string; p_into: string }; Returns: Json };
      post_job: { Args: { p_url_secret: string }; Returns: undefined };
      record_tag_failure: {
        Args: { p_entry_id: string; p_read_updated_at: string };
        Returns: undefined;
      };
      reject_category: { Args: { category_id: string }; Returns: Json };
      rename_activity: { Args: { p_id: string; p_name: string }; Returns: Json };
      resolve_activity: { Args: { p_name: string; p_user_id: string }; Returns: string };
      resolve_activity_list: { Args: { p_names: string[]; p_user_id: string }; Returns: string[] };
      save_ai_labels: {
        Args: {
          p_activity_names: string[];
          p_category_id: string;
          p_entry_id: string;
          p_proposed_description: string;
          p_proposed_name: string;
          p_read_updated_at: string;
        };
        Returns: boolean;
      };
      save_insights: {
        Args: { p_cards: Json; p_user_id: string; p_week_start: string };
        Returns: number;
      };
      seed_account: { Args: { uid: string }; Returns: undefined };
      set_activity_target: {
        Args: { p_activity_id: string; p_category_id: string; p_minutes: number };
        Returns: Json;
      };
      set_coach_note: { Args: { p_body: string }; Returns: Json };
      set_entry_activities: { Args: { p_entry_id: string; p_names: string[] }; Returns: Json };
      set_entry_activity_rows: {
        Args: {
          p_entry_id: string;
          p_ids: string[];
          p_source: Database["public"]["Enums"]["tag_source"];
          p_user_id: string;
        };
        Returns: undefined;
      };
      set_entry_tag: { Args: { category_id: string; entry_id: string }; Returns: Json };
      undo_insight: { Args: { p_id: string }; Returns: Json };
      untagged_due: {
        Args: Record<PropertyKey, never>;
        Returns: {
          activity_source: Database["public"]["Enums"]["tag_source"] | null;
          category_id: string | null;
          created_at: string;
          ended_at: string;
          form_opened_at: string;
          id: string;
          started_at: string;
          suggested_category_id: string | null;
          tag_attempts: number;
          tag_source: Database["public"]["Enums"]["tag_source"] | null;
          tagged_at: string | null;
          tagging_gave_up_at: string | null;
          text: string;
          time_zone: string;
          updated_at: string;
          user_id: string;
        }[];
        SetofOptions: {
          from: "*";
          to: "entries";
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
    };
    Enums: {
      activity_status: "active" | "merged";
      category_status: "active" | "suggested" | "rejected";
      insight_status: "new" | "accepted" | "dismissed";
      notification_kind: "nudge" | "review_reminder" | "heads_up";
      tag_source: "ai" | "me";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      activity_status: ["active", "merged"],
      category_status: ["active", "suggested", "rejected"],
      insight_status: ["new", "accepted", "dismissed"],
      notification_kind: ["nudge", "review_reminder", "heads_up"],
      tag_source: ["ai", "me"],
    },
  },
} as const;
