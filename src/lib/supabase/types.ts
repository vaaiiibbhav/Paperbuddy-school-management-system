import type { UserRole } from "@/types/auth";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: UserRole | null;
          school_id: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          role?: UserRole | null;
          school_id?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          full_name?: string | null;
          role?: UserRole | null;
          school_id?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      fee_categories: {
        Row: {
          id: string;
          name: string;
          code: string;
          description: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          description?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          description?: string | null;
          sort_order?: number;
          is_active?: boolean;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_categories_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_structures: {
        Row: {
          id: string;
          name: string;
          code: string;
          description: string | null;
          category_id: string;
          academic_year_id: string | null;
          financial_year_id: string | null;
          frequency: string;
          effective_from: string;
          effective_until: string | null;
          status: string;
          is_mandatory: boolean;
          priority: number;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          description?: string | null;
          category_id: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          frequency?: string;
          effective_from: string;
          effective_until?: string | null;
          status?: string;
          is_mandatory?: boolean;
          priority?: number;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          description?: string | null;
          category_id?: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          frequency?: string;
          effective_from?: string;
          effective_until?: string | null;
          status?: string;
          is_mandatory?: boolean;
          priority?: number;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_structures_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "fee_categories";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_structure_versions: {
        Row: {
          id: string;
          fee_structure_id: string;
          version: number;
          name: string;
          description: string | null;
          frequency: string;
          effective_from: string;
          effective_until: string | null;
          is_mandatory: boolean;
          priority: number;
          status: string;
          created_at: string;
          created_by: string;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          version: number;
          name: string;
          description?: string | null;
          frequency: string;
          effective_from: string;
          effective_until?: string | null;
          is_mandatory?: boolean;
          priority?: number;
          status?: string;
          created_at?: string;
          created_by: string;
        };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "fee_structure_versions_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_structure_components: {
        Row: {
          id: string;
          fee_structure_id: string;
          fee_structure_version_id: string | null;
          name: string;
          code: string;
          component_type: string;
          amount: number;
          percentage: number | null;
          tax_applicable: boolean;
          is_mandatory: boolean;
          sort_order: number;
          effective_from: string;
          effective_until: string | null;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          fee_structure_version_id?: string | null;
          name: string;
          code: string;
          component_type: string;
          amount?: number;
          percentage?: number | null;
          tax_applicable?: boolean;
          is_mandatory?: boolean;
          sort_order?: number;
          effective_from: string;
          effective_until?: string | null;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          fee_structure_id?: string;
          fee_structure_version_id?: string | null;
          name?: string;
          code?: string;
          component_type?: string;
          amount?: number;
          percentage?: number | null;
          tax_applicable?: boolean;
          is_mandatory?: boolean;
          sort_order?: number;
          effective_from?: string;
          effective_until?: string | null;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_structure_components_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_plans: {
        Row: {
          id: string;
          name: string;
          code: string;
          fee_structure_id: string;
          description: string | null;
          installment_count: number;
          due_date_type: string;
          due_day: number | null;
          grace_period_days: number;
          penalty_applicable: boolean;
          penalty_amount: number | null;
          penalty_frequency: string | null;
          status: string;
          effective_from: string;
          effective_until: string | null;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          fee_structure_id: string;
          description?: string | null;
          installment_count?: number;
          due_date_type?: string;
          due_day?: number | null;
          grace_period_days?: number;
          penalty_applicable?: boolean;
          penalty_amount?: number | null;
          penalty_frequency?: string | null;
          status?: string;
          effective_from: string;
          effective_until?: string | null;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          fee_structure_id?: string;
          description?: string | null;
          installment_count?: number;
          due_date_type?: string;
          due_day?: number | null;
          grace_period_days?: number;
          penalty_applicable?: boolean;
          penalty_amount?: number | null;
          penalty_frequency?: string | null;
          status?: string;
          effective_from?: string;
          effective_until?: string | null;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_plans_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_plan_installments: {
        Row: {
          id: string;
          fee_plan_id: string;
          installment_number: number;
          name: string;
          due_date_type: string;
          due_day: number | null;
          months_offset: number;
          amount: number | null;
          percentage: number | null;
          penalty_applicable: boolean;
          grace_period_days: number;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_plan_id: string;
          installment_number: number;
          name: string;
          due_date_type?: string;
          due_day?: number | null;
          months_offset?: number;
          amount?: number | null;
          percentage?: number | null;
          penalty_applicable?: boolean;
          grace_period_days?: number;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Update: {
          fee_plan_id?: string;
          installment_number?: number;
          name?: string;
          due_date_type?: string;
          due_day?: number | null;
          months_offset?: number;
          amount?: number | null;
          percentage?: number | null;
          penalty_applicable?: boolean;
          grace_period_days?: number;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_plan_installments_fee_plan_id_fkey";
            columns: ["fee_plan_id"];
            isOneToOne: false;
            referencedRelation: "fee_plans";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_rules: {
        Row: {
          id: string;
          name: string;
          code: string;
          description: string | null;
          fee_structure_id: string | null;
          rule_type: string;
          condition_logic: string;
          priority: number;
          effective_from: string;
          effective_until: string | null;
          status: string;
          is_system: boolean;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          description?: string | null;
          fee_structure_id?: string | null;
          rule_type: string;
          condition_logic?: string;
          priority?: number;
          effective_from: string;
          effective_until?: string | null;
          status?: string;
          is_system?: boolean;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          description?: string | null;
          fee_structure_id?: string | null;
          rule_type?: string;
          condition_logic?: string;
          priority?: number;
          effective_from?: string;
          effective_until?: string | null;
          status?: string;
          is_system?: boolean;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_rules_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_rule_conditions: {
        Row: {
          id: string;
          fee_rule_id: string;
          field_name: string;
          operator: string;
          field_value: string | null;
          field_value_low: string | null;
          field_value_high: string | null;
          sort_order: number;
          created_at: string;
          created_by: string;
          version: number;
        };
        Insert: {
          id?: string;
          fee_rule_id: string;
          field_name: string;
          operator: string;
          field_value?: string | null;
          field_value_low?: string | null;
          field_value_high?: string | null;
          sort_order?: number;
          created_at?: string;
          created_by: string;
          version?: number;
        };
        Update: {
          fee_rule_id?: string;
          field_name?: string;
          operator?: string;
          field_value?: string | null;
          field_value_low?: string | null;
          field_value_high?: string | null;
          sort_order?: number;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_rule_conditions_fee_rule_id_fkey";
            columns: ["fee_rule_id"];
            isOneToOne: false;
            referencedRelation: "fee_rules";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_discounts: {
        Row: {
          id: string;
          name: string;
          code: string;
          fee_structure_id: string | null;
          discount_type: string;
          value: number;
          max_discount_amount: number | null;
          applicable_scope: string;
          effective_from: string;
          effective_until: string | null;
          require_approval: boolean;
          status: string;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          fee_structure_id?: string | null;
          discount_type: string;
          value: number;
          max_discount_amount?: number | null;
          applicable_scope?: string;
          effective_from: string;
          effective_until?: string | null;
          require_approval?: boolean;
          status?: string;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          fee_structure_id?: string | null;
          discount_type?: string;
          value?: number;
          max_discount_amount?: number | null;
          applicable_scope?: string;
          effective_from?: string;
          effective_until?: string | null;
          require_approval?: boolean;
          status?: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_discounts_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_scholarships: {
        Row: {
          id: string;
          name: string;
          code: string;
          scholarship_type: string;
          fee_structure_id: string | null;
          criteria: string | null;
          discount_type: string;
          discount_value: number;
          max_discount_amount: number | null;
          requires_approval: boolean;
          approval_workflow: string | null;
          effective_from: string;
          effective_until: string | null;
          status: string;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          scholarship_type: string;
          fee_structure_id?: string | null;
          criteria?: string | null;
          discount_type?: string;
          discount_value: number;
          max_discount_amount?: number | null;
          requires_approval?: boolean;
          approval_workflow?: string | null;
          effective_from: string;
          effective_until?: string | null;
          status?: string;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          scholarship_type?: string;
          fee_structure_id?: string | null;
          criteria?: string | null;
          discount_type?: string;
          discount_value?: number;
          max_discount_amount?: number | null;
          requires_approval?: boolean;
          approval_workflow?: string | null;
          effective_from?: string;
          effective_until?: string | null;
          status?: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_scholarships_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_concessions: {
        Row: {
          id: string;
          name: string;
          code: string;
          concession_type: string;
          fee_structure_id: string | null;
          discount_type: string;
          value: number;
          requires_approval: boolean;
          approval_workflow: string | null;
          effective_from: string;
          effective_until: string | null;
          status: string;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          concession_type: string;
          fee_structure_id?: string | null;
          discount_type?: string;
          value: number;
          requires_approval?: boolean;
          approval_workflow?: string | null;
          effective_from: string;
          effective_until?: string | null;
          status?: string;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          concession_type?: string;
          fee_structure_id?: string | null;
          discount_type?: string;
          value?: number;
          requires_approval?: boolean;
          approval_workflow?: string | null;
          effective_from?: string;
          effective_until?: string | null;
          status?: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_concessions_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_tax_rules: {
        Row: {
          id: string;
          name: string;
          code: string;
          tax_type: string;
          rate: number;
          applies_to: string;
          fee_structure_id: string | null;
          effective_from: string;
          effective_until: string | null;
          is_compound: boolean;
          status: string;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          tax_type: string;
          rate: number;
          applies_to?: string;
          fee_structure_id?: string | null;
          effective_from: string;
          effective_until?: string | null;
          is_compound?: boolean;
          status?: string;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          name?: string;
          code?: string;
          tax_type?: string;
          rate?: number;
          applies_to?: string;
          fee_structure_id?: string | null;
          effective_from?: string;
          effective_until?: string | null;
          is_compound?: boolean;
          status?: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_tax_rules_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_class_wise_fees: {
        Row: {
          id: string;
          fee_structure_id: string;
          class_id: string;
          effective_from: string;
          effective_until: string | null;
          sort_order: number;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          class_id: string;
          effective_from: string;
          effective_until?: string | null;
          sort_order?: number;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Update: {
          fee_structure_id?: string;
          class_id?: string;
          effective_from?: string;
          effective_until?: string | null;
          sort_order?: number;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_class_wise_fees_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_grade_wise_fees: {
        Row: {
          id: string;
          fee_structure_id: string;
          grade_id: string;
          effective_from: string;
          effective_until: string | null;
          sort_order: number;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          grade_id: string;
          effective_from: string;
          effective_until?: string | null;
          sort_order?: number;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Update: {
          fee_structure_id?: string;
          grade_id?: string;
          effective_from?: string;
          effective_until?: string | null;
          sort_order?: number;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_grade_wise_fees_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_academic_year_mappings: {
        Row: {
          id: string;
          fee_structure_id: string;
          academic_year_id: string;
          effective_from: string;
          effective_until: string | null;
          is_default: boolean;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          academic_year_id: string;
          effective_from: string;
          effective_until?: string | null;
          is_default?: boolean;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Update: {
          fee_structure_id?: string;
          academic_year_id?: string;
          effective_from?: string;
          effective_until?: string | null;
          is_default?: boolean;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_academic_year_mappings_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_financial_year_mappings: {
        Row: {
          id: string;
          fee_structure_id: string;
          financial_year_id: string;
          effective_from: string;
          effective_until: string | null;
          is_default: boolean;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          financial_year_id: string;
          effective_from: string;
          effective_until?: string | null;
          is_default?: boolean;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Update: {
          fee_structure_id?: string;
          financial_year_id?: string;
          effective_from?: string;
          effective_until?: string | null;
          is_default?: boolean;
          updated_at?: string | null;
          updated_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_financial_year_mappings_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_assignments: {
        Row: {
          id: string;
          fee_structure_id: string;
          fee_plan_id: string | null;
          student_id: string | null;
          class_id: string | null;
          grade_id: string | null;
          section_id: string | null;
          academic_year_id: string;
          financial_year_id: string;
          assignment_type: string;
          status: string;
          effective_from: string;
          effective_until: string | null;
          assigned_by: string;
          assignment_reason: string | null;
          notes: string | null;
          created_at: string;
          created_by: string;
          updated_at: string | null;
          updated_by: string | null;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          fee_structure_id: string;
          fee_plan_id?: string | null;
          student_id?: string | null;
          class_id?: string | null;
          grade_id?: string | null;
          section_id?: string | null;
          academic_year_id: string;
          financial_year_id: string;
          assignment_type?: string;
          status?: string;
          effective_from: string;
          effective_until?: string | null;
          assigned_by: string;
          assignment_reason?: string | null;
          notes?: string | null;
          created_at?: string;
          created_by: string;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          fee_structure_id?: string;
          fee_plan_id?: string | null;
          student_id?: string | null;
          class_id?: string | null;
          grade_id?: string | null;
          section_id?: string | null;
          academic_year_id?: string;
          financial_year_id?: string;
          assignment_type?: string;
          status?: string;
          effective_from?: string;
          effective_until?: string | null;
          assigned_by?: string;
          assignment_reason?: string | null;
          notes?: string | null;
          updated_at?: string | null;
          updated_by?: string | null;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "fee_assignments_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            isOneToOne: false;
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_assignment_history: {
        Row: {
          id: string;
          fee_assignment_id: string;
          action: string;
          old_status: string | null;
          new_status: string | null;
          reason: string | null;
          performed_by: string;
          performed_at: string;
          metadata: Json | null;
        };
        Insert: {
          id?: string;
          fee_assignment_id: string;
          action: string;
          old_status?: string | null;
          new_status?: string | null;
          reason?: string | null;
          performed_by: string;
          performed_at?: string;
          metadata?: Json | null;
        };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "fee_assignment_history_fee_assignment_id_fkey";
            columns: ["fee_assignment_id"];
            isOneToOne: false;
            referencedRelation: "fee_assignments";
            referencedColumns: ["id"];
          }
        ];
      };
      fee_engine_audit_log: {
        Row: {
          id: string;
          entity_type: string;
          entity_id: string;
          action: string;
          old_values: Json | null;
          new_values: Json | null;
          reason: string | null;
          performed_by: string;
          performed_at: string;
          correlation_id: string | null;
          metadata: Json | null;
        };
        Insert: {
          id?: string;
          entity_type: string;
          entity_id: string;
          action: string;
          old_values?: Json | null;
          new_values?: Json | null;
          reason?: string | null;
          performed_by: string;
          performed_at?: string;
          correlation_id?: string | null;
          metadata?: Json | null;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      invoices: {
        Row: {
          id: string;
          invoice_number: string;
          student_id: string;
          calculation_snapshot_id: string;
          academic_year_id: string | null;
          financial_year_id: string | null;
          billing_event: string;
          billing_cycle: string | null;
          issue_date: string;
          due_date: string;
          currency: string;
          subtotal: number;
          total_discount: number;
          total_concession: number;
          total_scholarship: number;
          total_tax: number;
          total_amount: number;
          amount_paid: number;
          outstanding_amount: number;
          status: string;
          payment_status: string;
          payment_terms: number;
          institution_name: string | null;
          institution_address: string | null;
          student_name: string | null;
          student_admission_number: string | null;
          student_grade: string | null;
          student_section: string | null;
          parent_name: string | null;
          parent_email: string | null;
          parent_phone: string | null;
          notes: string | null;
          created_by: string;
          updated_by: string | null;
          published_at: string | null;
          cancelled_at: string | null;
          cancelled_reason: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          invoice_number: string;
          student_id: string;
          calculation_snapshot_id: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          billing_event?: string;
          billing_cycle?: string | null;
          issue_date?: string;
          due_date: string;
          currency?: string;
          subtotal?: number;
          total_discount?: number;
          total_concession?: number;
          total_scholarship?: number;
          total_tax?: number;
          total_amount?: number;
          amount_paid?: number;
          outstanding_amount?: number;
          status?: string;
          payment_status?: string;
          payment_terms?: number;
          institution_name?: string | null;
          institution_address?: string | null;
          student_name?: string | null;
          student_admission_number?: string | null;
          student_grade?: string | null;
          student_section?: string | null;
          parent_name?: string | null;
          parent_email?: string | null;
          parent_phone?: string | null;
          notes?: string | null;
          created_by: string;
          updated_by?: string | null;
          published_at?: string | null;
          cancelled_at?: string | null;
          cancelled_reason?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          invoice_number?: string;
          student_id?: string;
          calculation_snapshot_id?: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          billing_event?: string;
          billing_cycle?: string | null;
          issue_date?: string;
          due_date?: string;
          currency?: string;
          subtotal?: number;
          total_discount?: number;
          total_concession?: number;
          total_scholarship?: number;
          total_tax?: number;
          total_amount?: number;
          amount_paid?: number;
          outstanding_amount?: number;
          status?: string;
          payment_status?: string;
          payment_terms?: number;
          institution_name?: string | null;
          institution_address?: string | null;
          student_name?: string | null;
          student_admission_number?: string | null;
          student_grade?: string | null;
          student_section?: string | null;
          parent_name?: string | null;
          parent_email?: string | null;
          parent_phone?: string | null;
          notes?: string | null;
          updated_by?: string | null;
          published_at?: string | null;
          cancelled_at?: string | null;
          cancelled_reason?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "invoices_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "students";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoices_calculation_snapshot_id_fkey";
            columns: ["calculation_snapshot_id"];
            referencedRelation: "fee_calculations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoices_academic_year_id_fkey";
            columns: ["academic_year_id"];
            referencedRelation: "academic_years";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoices_financial_year_id_fkey";
            columns: ["financial_year_id"];
            referencedRelation: "financial_years";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoices_created_by_fkey";
            columns: ["created_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoices_updated_by_fkey";
            columns: ["updated_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoices_deleted_by_fkey";
            columns: ["deleted_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          }
        ];
      };
      invoice_lines: {
        Row: {
          id: string;
          invoice_id: string;
          fee_category_id: string | null;
          fee_structure_id: string | null;
          fee_plan_id: string | null;
          description: string;
          quantity: number;
          unit_amount: number;
          discount_amount: number;
          concession_amount: number;
          scholarship_amount: number;
          tax_amount: number;
          line_total: number;
          sort_order: number;
          created_at: string;
          updated_at: string;
          version: number;
        };
        Insert: {
          id?: string;
          invoice_id: string;
          fee_category_id?: string | null;
          fee_structure_id?: string | null;
          fee_plan_id?: string | null;
          description: string;
          quantity?: number;
          unit_amount?: number;
          discount_amount?: number;
          concession_amount?: number;
          scholarship_amount?: number;
          tax_amount?: number;
          line_total?: number;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          version?: number;
        };
        Update: {
          id?: string;
          invoice_id?: string;
          fee_category_id?: string | null;
          fee_structure_id?: string | null;
          fee_plan_id?: string | null;
          description?: string;
          quantity?: number;
          unit_amount?: number;
          discount_amount?: number;
          concession_amount?: number;
          scholarship_amount?: number;
          tax_amount?: number;
          line_total?: number;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey";
            columns: ["invoice_id"];
            referencedRelation: "invoices";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoice_lines_fee_category_id_fkey";
            columns: ["fee_category_id"];
            referencedRelation: "fee_categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoice_lines_fee_structure_id_fkey";
            columns: ["fee_structure_id"];
            referencedRelation: "fee_structures";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "invoice_lines_fee_plan_id_fkey";
            columns: ["fee_plan_id"];
            referencedRelation: "fee_plans";
            referencedColumns: ["id"];
          }
        ];
      };
      credit_notes: {
        Row: {
          id: string;
          credit_note_number: string;
          invoice_id: string;
          student_id: string;
          academic_year_id: string | null;
          financial_year_id: string | null;
          credit_note_type: string;
          reason: string;
          total_amount: number;
          outstanding_amount: number;
          status: string;
          notes: string | null;
          created_by: string;
          updated_by: string | null;
          published_at: string | null;
          cancelled_at: string | null;
          cancelled_reason: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          credit_note_number: string;
          invoice_id: string;
          student_id: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          credit_note_type: string;
          reason: string;
          total_amount?: number;
          outstanding_amount?: number;
          status?: string;
          notes?: string | null;
          created_by: string;
          updated_by?: string | null;
          published_at?: string | null;
          cancelled_at?: string | null;
          cancelled_reason?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          credit_note_number?: string;
          invoice_id?: string;
          student_id?: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          credit_note_type?: string;
          reason?: string;
          total_amount?: number;
          outstanding_amount?: number;
          status?: string;
          notes?: string | null;
          updated_by?: string | null;
          published_at?: string | null;
          cancelled_at?: string | null;
          cancelled_reason?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "credit_notes_invoice_id_fkey";
            columns: ["invoice_id"];
            referencedRelation: "invoices";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "credit_notes_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "students";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "credit_notes_created_by_fkey";
            columns: ["created_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "credit_notes_updated_by_fkey";
            columns: ["updated_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "credit_notes_deleted_by_fkey";
            columns: ["deleted_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          }
        ];
      };
      credit_note_lines: {
        Row: {
          id: string;
          credit_note_id: string;
          invoice_line_id: string | null;
          description: string;
          quantity: number;
          unit_amount: number;
          discount_amount: number;
          concession_amount: number;
          scholarship_amount: number;
          tax_amount: number;
          line_total: number;
          sort_order: number;
          created_at: string;
          updated_at: string;
          version: number;
        };
        Insert: {
          id?: string;
          credit_note_id: string;
          invoice_line_id?: string | null;
          description: string;
          quantity?: number;
          unit_amount?: number;
          discount_amount?: number;
          concession_amount?: number;
          scholarship_amount?: number;
          tax_amount?: number;
          line_total?: number;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          version?: number;
        };
        Update: {
          id?: string;
          credit_note_id?: string;
          invoice_line_id?: string | null;
          description?: string;
          quantity?: number;
          unit_amount?: number;
          discount_amount?: number;
          concession_amount?: number;
          scholarship_amount?: number;
          tax_amount?: number;
          line_total?: number;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "credit_note_lines_credit_note_id_fkey";
            columns: ["credit_note_id"];
            referencedRelation: "credit_notes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "credit_note_lines_invoice_line_id_fkey";
            columns: ["invoice_line_id"];
            referencedRelation: "invoice_lines";
            referencedColumns: ["id"];
          }
        ];
      };
      invoice_audit_log: {
        Row: {
          id: string;
          invoice_id: string | null;
          credit_note_id: string | null;
          event_type: string;
          event_data: Json | null;
          performed_by: string | null;
          performed_at: string;
          ip_address: string | null;
        };
        Insert: {
          id?: string;
          invoice_id?: string | null;
          credit_note_id?: string | null;
          event_type: string;
          event_data?: Json | null;
          performed_by?: string | null;
          performed_at?: string;
          ip_address?: string | null;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      invoice_sequences: {
        Row: {
          id: string;
          academic_year_id: string | null;
          institution_name: string;
          year_prefix: string;
          last_number: number;
          prefix_format: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          academic_year_id?: string | null;
          institution_name: string;
          year_prefix: string;
          last_number?: number;
          prefix_format?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          academic_year_id?: string | null;
          institution_name?: string;
          year_prefix?: string;
          last_number?: number;
          prefix_format?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      event_log: {
        Row: {
          id: string;
          event_type: string;
          entity_type: string;
          entity_id: string;
          description: string | null;
          metadata: Json | null;
          severity: string;
          performed_by: string | null;
          performed_at: string;
          correlation_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_type: string;
          entity_type: string;
          entity_id: string;
          description?: string | null;
          metadata?: Json | null;
          severity?: string;
          performed_by?: string | null;
          performed_at?: string;
          correlation_id?: string | null;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      payment_methods: {
        Row: {
          id: string;
          code: string;
          name: string;
          category: string;
          description: string | null;
          is_active: boolean;
          requires_authorization: boolean;
          supports_partial: boolean;
          supports_refund: boolean;
          sort_order: number;
          created_by: string;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          category: string;
          description?: string | null;
          is_active?: boolean;
          requires_authorization?: boolean;
          supports_partial?: boolean;
          supports_refund?: boolean;
          sort_order?: number;
          created_by: string;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          category?: string;
          description?: string | null;
          is_active?: boolean;
          requires_authorization?: boolean;
          supports_partial?: boolean;
          supports_refund?: boolean;
          sort_order?: number;
          updated_by?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [];
      };
      payment_instruments: {
        Row: {
          id: string;
          payment_method_id: string;
          institution_name: string;
          instrument_name: string;
          instrument_details: Json | null;
          is_active: boolean;
          created_by: string;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          payment_method_id: string;
          institution_name: string;
          instrument_name: string;
          instrument_details?: Json | null;
          is_active?: boolean;
          created_by: string;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          payment_method_id?: string;
          institution_name?: string;
          instrument_name?: string;
          instrument_details?: Json | null;
          is_active?: boolean;
          updated_by?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "payment_instruments_payment_method_id_fkey";
            columns: ["payment_method_id"];
            referencedRelation: "payment_methods";
            referencedColumns: ["id"];
          }
        ];
      };
      payments: {
        Row: {
          id: string;
          payment_reference: string;
          student_id: string;
          invoice_id: string | null;
          amount: number;
          currency: string;
          payment_method_id: string;
          payment_instrument_id: string | null;
          channel: string;
          payment_provider: string | null;
          gateway_transaction_id: string | null;
          authorization_id: string | null;
          payment_date: string;
          payment_time: string;
          status: string;
          idempotency_key: string | null;
          parent_name: string | null;
          parent_email: string | null;
          parent_phone: string | null;
          student_name: string | null;
          student_admission_number: string | null;
          remarks: string | null;
          created_by: string;
          updated_by: string | null;
          published_at: string | null;
          captured_at: string | null;
          cancelled_at: string | null;
          cancelled_reason: string | null;
          expired_at: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          payment_reference: string;
          student_id: string;
          invoice_id?: string | null;
          amount: number;
          currency?: string;
          payment_method_id: string;
          payment_instrument_id?: string | null;
          channel?: string;
          payment_provider?: string | null;
          gateway_transaction_id?: string | null;
          authorization_id?: string | null;
          payment_date?: string;
          payment_time?: string;
          status?: string;
          idempotency_key?: string | null;
          parent_name?: string | null;
          parent_email?: string | null;
          parent_phone?: string | null;
          student_name?: string | null;
          student_admission_number?: string | null;
          remarks?: string | null;
          created_by: string;
          updated_by?: string | null;
          published_at?: string | null;
          captured_at?: string | null;
          cancelled_at?: string | null;
          cancelled_reason?: string | null;
          expired_at?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          payment_reference?: string;
          student_id?: string;
          invoice_id?: string | null;
          amount?: number;
          currency?: string;
          payment_method_id?: string;
          payment_instrument_id?: string | null;
          channel?: string;
          payment_provider?: string | null;
          gateway_transaction_id?: string | null;
          authorization_id?: string | null;
          payment_date?: string;
          payment_time?: string;
          status?: string;
          idempotency_key?: string | null;
          parent_name?: string | null;
          parent_email?: string | null;
          parent_phone?: string | null;
          student_name?: string | null;
          student_admission_number?: string | null;
          remarks?: string | null;
          updated_by?: string | null;
          published_at?: string | null;
          captured_at?: string | null;
          cancelled_at?: string | null;
          cancelled_reason?: string | null;
          expired_at?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "payments_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "students";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_invoice_id_fkey";
            columns: ["invoice_id"];
            referencedRelation: "invoices";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_payment_method_id_fkey";
            columns: ["payment_method_id"];
            referencedRelation: "payment_methods";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_payment_instrument_id_fkey";
            columns: ["payment_instrument_id"];
            referencedRelation: "payment_instruments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_created_by_fkey";
            columns: ["created_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_updated_by_fkey";
            columns: ["updated_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payments_deleted_by_fkey";
            columns: ["deleted_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          }
        ];
      };
      payment_attempts: {
        Row: {
          id: string;
          payment_id: string;
          attempt_number: number;
          channel: string;
          method: string;
          provider: string | null;
          gateway_transaction_id: string | null;
          authorization_id: string | null;
          amount: number;
          currency: string;
          status: string;
          failure_reason: string | null;
          failure_code: string | null;
          gateway_request: Json | null;
          gateway_response: Json | null;
          signature_valid: boolean | null;
          performed_by: string | null;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          payment_id: string;
          attempt_number?: number;
          channel: string;
          method: string;
          provider?: string | null;
          gateway_transaction_id?: string | null;
          authorization_id?: string | null;
          amount: number;
          currency?: string;
          status?: string;
          failure_reason?: string | null;
          failure_code?: string | null;
          gateway_request?: Json | null;
          gateway_response?: Json | null;
          signature_valid?: boolean | null;
          performed_by?: string | null;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "payment_attempts_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["id"];
          }
        ];
      };
      payment_allocations: {
        Row: {
          id: string;
          payment_id: string;
          invoice_id: string;
          amount: number;
          allocated_amount: number;
          outstanding_before_allocation: number;
          outstanding_after_allocation: number;
          allocation_policy: string;
          allocation_order: number;
          notes: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          payment_id: string;
          invoice_id: string;
          amount: number;
          allocated_amount?: number;
          outstanding_before_allocation?: number;
          outstanding_after_allocation?: number;
          allocation_policy?: string;
          allocation_order?: number;
          notes?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          payment_id?: string;
          invoice_id?: string;
          amount?: number;
          allocated_amount?: number;
          outstanding_before_allocation?: number;
          outstanding_after_allocation?: number;
          allocation_policy?: string;
          allocation_order?: number;
          notes?: string | null;
          updated_by?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "payment_allocations_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payment_allocations_invoice_id_fkey";
            columns: ["invoice_id"];
            referencedRelation: "invoices";
            referencedColumns: ["id"];
          }
        ];
      };
      receipts: {
        Row: {
          id: string;
          receipt_number: string;
          payment_id: string;
          student_id: string;
          academic_year_id: string | null;
          financial_year_id: string | null;
          receipt_date: string;
          total_amount: number;
          total_allocated: number;
          payment_method: string;
          collection_channel: string;
          institution_name: string | null;
          student_name: string | null;
          student_admission_number: string | null;
          parent_name: string | null;
          notes: string | null;
          created_by: string;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          receipt_number: string;
          payment_id: string;
          student_id: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          receipt_date?: string;
          total_amount: number;
          total_allocated?: number;
          payment_method: string;
          collection_channel: string;
          institution_name?: string | null;
          student_name?: string | null;
          student_admission_number?: string | null;
          parent_name?: string | null;
          notes?: string | null;
          created_by: string;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          receipt_number?: string;
          payment_id?: string;
          student_id?: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          receipt_date?: string;
          total_amount?: number;
          total_allocated?: number;
          payment_method?: string;
          collection_channel?: string;
          institution_name?: string | null;
          student_name?: string | null;
          student_admission_number?: string | null;
          parent_name?: string | null;
          notes?: string | null;
          updated_by?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "receipts_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "receipts_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "students";
            referencedColumns: ["id"];
          }
        ];
      };
      receipt_lines: {
        Row: {
          id: string;
          receipt_id: string;
          invoice_id: string | null;
          description: string;
          amount: number;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          receipt_id: string;
          invoice_id?: string | null;
          description: string;
          amount: number;
          sort_order?: number;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "receipt_lines_receipt_id_fkey";
            columns: ["receipt_id"];
            referencedRelation: "receipts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "receipt_lines_invoice_id_fkey";
            columns: ["invoice_id"];
            referencedRelation: "invoices";
            referencedColumns: ["id"];
          }
        ];
      };
      refunds: {
        Row: {
          id: string;
          refund_number: string;
          payment_id: string;
          student_id: string;
          invoice_id: string | null;
          refund_type: string;
          reason: string;
          refund_amount: number;
          refund_method: string;
          refund_channel: string;
          status: string;
          approved_by: string | null;
          approved_at: string | null;
          processed_at: string | null;
          gateway_refund_id: string | null;
          gateway_response: Json | null;
          notes: string | null;
          created_by: string;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
          deleted_by: string | null;
          version: number;
        };
        Insert: {
          id?: string;
          refund_number: string;
          payment_id: string;
          student_id: string;
          invoice_id?: string | null;
          refund_type: string;
          reason: string;
          refund_amount: number;
          refund_method: string;
          refund_channel: string;
          status?: string;
          approved_by?: string | null;
          approved_at?: string | null;
          processed_at?: string | null;
          gateway_refund_id?: string | null;
          gateway_response?: Json | null;
          notes?: string | null;
          created_by: string;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Update: {
          id?: string;
          refund_number?: string;
          payment_id?: string;
          student_id?: string;
          invoice_id?: string | null;
          refund_type?: string;
          reason?: string;
          refund_amount?: number;
          refund_method?: string;
          refund_channel?: string;
          status?: string;
          approved_by?: string | null;
          approved_at?: string | null;
          processed_at?: string | null;
          gateway_refund_id?: string | null;
          gateway_response?: Json | null;
          notes?: string | null;
          updated_by?: string | null;
          updated_at?: string;
          deleted_at?: string | null;
          deleted_by?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "refunds_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "refunds_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "students";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "refunds_invoice_id_fkey";
            columns: ["invoice_id"];
            referencedRelation: "invoices";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "refunds_approved_by_fkey";
            columns: ["approved_by"];
            referencedRelation: "auth.users";
            referencedColumns: ["id"];
          }
        ];
      };
      refund_lines: {
        Row: {
          id: string;
          refund_id: string;
          payment_id: string;
          allocation_id: string | null;
          invoice_id: string | null;
          description: string;
          amount: number;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          refund_id: string;
          payment_id: string;
          allocation_id?: string | null;
          invoice_id?: string | null;
          description: string;
          amount: number;
          sort_order?: number;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [
          {
            foreignKeyName: "refund_lines_refund_id_fkey";
            columns: ["refund_id"];
            referencedRelation: "refunds";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "refund_lines_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["id"];
          }
        ];
      };
      payment_audit_log: {
        Row: {
          id: string;
          payment_id: string | null;
          refund_id: string | null;
          allocation_id: string | null;
          event_type: string;
          event_data: Json | null;
          performed_by: string | null;
          performed_at: string;
          ip_address: string | null;
        };
        Insert: {
          id?: string;
          payment_id?: string | null;
          refund_id?: string | null;
          allocation_id?: string | null;
          event_type: string;
          event_data?: Json | null;
          performed_by?: string | null;
          performed_at?: string;
          ip_address?: string | null;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      payment_sequences: {
        Row: {
          id: string;
          academic_year_id: string | null;
          institution_name: string;
          year_prefix: string;
          last_payment_number: number;
          last_receipt_number: number;
          last_refund_number: number;
          payment_prefix_format: string;
          receipt_prefix_format: string;
          refund_prefix_format: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          academic_year_id?: string | null;
          institution_name: string;
          year_prefix: string;
          last_payment_number?: number;
          last_receipt_number?: number;
          last_refund_number?: number;
          payment_prefix_format?: string;
          receipt_prefix_format?: string;
          refund_prefix_format?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          academic_year_id?: string | null;
          institution_name?: string;
          year_prefix?: string;
          last_payment_number?: number;
          last_receipt_number?: number;
          last_refund_number?: number;
          payment_prefix_format?: string;
          receipt_prefix_format?: string;
          refund_prefix_format?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      payment_summaries: {
        Row: {
          id: string;
          student_id: string;
          academic_year_id: string | null;
          financial_year_id: string | null;
          total_paid: number;
          total_refunded: number;
          total_outstanding: number;
          payment_count: number;
          refund_count: number;
          last_payment_date: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          total_paid?: number;
          total_refunded?: number;
          total_outstanding?: number;
          payment_count?: number;
          refund_count?: number;
          last_payment_date?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          academic_year_id?: string | null;
          financial_year_id?: string | null;
          total_paid?: number;
          total_refunded?: number;
          total_outstanding?: number;
          payment_count?: number;
          refund_count?: number;
          last_payment_date?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "payment_summaries_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "students";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      fee_structure_frequency: "one_time" | "monthly" | "quarterly" | "half_yearly" | "annual" | "custom";
      fee_structure_status: "draft" | "under_review" | "approved" | "published" | "active" | "retired" | "archived";
      fee_plan_due_date_type: "fixed" | "relative" | "custom";
      fee_plan_status: "draft" | "approved" | "published" | "active" | "retired" | "archived";
      fee_component_type: "base" | "optional" | "adjustment" | "discount" | "scholarship" | "penalty" | "outstanding" | "future_tax";
      fee_rule_type: "applicability" | "discount" | "concession" | "scholarship" | "tax" | "penalty" | "priority";
      fee_rule_status: "draft" | "under_review" | "approved" | "published" | "active" | "retired" | "archived";
      fee_discount_type: "fixed" | "percentage";
      fee_discount_applicable_scope: "structure" | "component" | "plan";
      fee_discount_status: "draft" | "approved" | "published" | "active" | "retired" | "archived";
      fee_scholarship_discount_type: "fixed" | "percentage";
      fee_scholarship_status: "draft" | "approved" | "published" | "active" | "retired" | "archived";
      fee_concession_discount_type: "fixed" | "percentage";
      fee_concession_status: "draft" | "approved" | "published" | "active" | "retired" | "archived";
      fee_tax_type: "gst" | "vat" | "service_tax" | "swachh_bharat" | "education_cess" | "custom";
      fee_tax_applies_to: "all" | "base" | "optional" | "adjustment";
      fee_tax_status: "draft" | "approved" | "published" | "active" | "retired" | "archived";
      fee_assignment_type: "automatic" | "manual" | "bulk" | "waiver";
      fee_assignment_status: "active" | "suspended" | "completed" | "waived" | "archived";
      fee_assignment_history_action: "created" | "updated" | "suspended" | "resumed" | "waived" | "archived" | "status_changed";
      fee_rule_operator: "equals" | "not_equals" | "greater_than" | "less_than" | "greater_than_or_equal" | "less_than_or_equal" | "in" | "not_in" | "contains" | "starts_with" | "ends_with" | "is_null" | "is_not_null" | "between";
      fee_rule_condition_logic: "AND" | "OR";
      fee_condition_logic: "AND" | "OR";
      invoice_status: "draft" | "published" | "cancelled" | "credit_note";
      invoice_payment_status: "unpaid" | "partial" | "paid" | "overdue";
      credit_note_type: "invoice_adjustment" | "partial_payment_refund" | "scholarship_adjustment" | "concession_adjustment" | "overpayment_refund";
      credit_note_status: "draft" | "published" | "cancelled";
      payment_method_category: "online" | "offline" | "institutional";
      payment_status: "draft" | "initiated" | "pending" | "authorized" | "captured" | "allocated" | "completed" | "failed" | "cancelled" | "expired" | "partially_refunded" | "refunded" | "disputed";
      payment_channel: "parent_portal" | "student_portal" | "mobile_app" | "finance_office" | "kiosk" | "erp" | "public_link" | "api" | "third_party_integration";
      allocation_policy: "auto" | "manual";
      refund_type: "full" | "partial" | "gateway" | "offline";
      refund_status: "draft" | "pending_approval" | "approved" | "processed" | "completed" | "rejected" | "cancelled";
      receipt_channel: "parent_portal" | "student_portal" | "mobile_app" | "finance_office" | "kiosk" | "erp" | "public_link" | "api";
    };
    CompositeTypes: Record<string, never>;
  };
}
