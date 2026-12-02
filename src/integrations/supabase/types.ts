export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      calculations: {
        Row: {
          category_id: string | null
          cost_type: string
          created_at: string
          duplicated_from: string | null
          energy_cost: number
          equipment_cost: number
          fixed_profit: number | null
          id: string
          ink_cost: number
          is_favorite: boolean
          labor_cost: number
          lot_cost: number
          lot_quantity: number
          margin_percentage: number
          other_material_cost: number
          other_operational_cost: number
          paper_cost: number
          product_id: string | null
          product_name: string
          profit: number
          raw_inputs: Json | null
          rent_cost: number
          sale_price: number
          total_cost: number
          unit_price: number
          user_id: string
          varnish_cost: number
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          cost_type?: string
          created_at?: string
          duplicated_from?: string | null
          energy_cost?: number
          equipment_cost?: number
          fixed_profit?: number | null
          id?: string
          ink_cost?: number
          is_favorite?: boolean
          labor_cost?: number
          lot_cost?: number
          lot_quantity?: number
          margin_percentage?: number
          other_material_cost?: number
          other_operational_cost?: number
          paper_cost?: number
          product_id?: string | null
          product_name: string
          profit: number
          raw_inputs?: Json | null
          rent_cost?: number
          sale_price: number
          total_cost: number
          unit_price: number
          user_id: string
          varnish_cost?: number
        }
        Update: {
          category_id?: string | null
          cost_type?: string
          created_at?: string
          duplicated_from?: string | null
          energy_cost?: number
          equipment_cost?: number
          fixed_profit?: number | null
          id?: string
          ink_cost?: number
          is_favorite?: boolean
          labor_cost?: number
          lot_cost?: number
          lot_quantity?: number
          margin_percentage?: number
          other_material_cost?: number
          other_operational_cost?: number
          paper_cost?: number
          product_id?: string | null
          product_name?: string
          profit?: number
          raw_inputs?: Json | null
          rent_cost?: number
          sale_price?: number
          total_cost?: number
          unit_price?: number
          user_id?: string
          varnish_cost?: number
        }
        Relationships: []
      }
      catalog_banners: {
        Row: {
          bg_color: string
          created_at: string
          cta_label: string | null
          cta_url: string | null
          eyebrow: string | null
          id: string
          image_desktop_url: string | null
          image_mobile_url: string | null
          is_active: boolean
          sort_order: number
          storage_path_desktop: string | null
          storage_path_mobile: string | null
          subtitle: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bg_color?: string
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          eyebrow?: string | null
          id?: string
          image_desktop_url?: string | null
          image_mobile_url?: string | null
          is_active?: boolean
          sort_order?: number
          storage_path_desktop?: string | null
          storage_path_mobile?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bg_color?: string
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          eyebrow?: string | null
          id?: string
          image_desktop_url?: string | null
          image_mobile_url?: string | null
          is_active?: boolean
          sort_order?: number
          storage_path_desktop?: string | null
          storage_path_mobile?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      catalog_featured: {
        Row: {
          badge: string | null
          created_at: string
          id: string
          is_active: boolean
          product_id: string
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          product_id: string
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          badge?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          product_id?: string
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_featured_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_product_categories: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          parent_id: string | null
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_product_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "catalog_product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_product_images: {
        Row: {
          created_at: string
          id: string
          product_id: string
          sort_order: number
          storage_path: string | null
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          sort_order?: number
          storage_path?: string | null
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          sort_order?: number
          storage_path?: string | null
          url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "catalog_products"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_product_variants: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          price: number
          product_id: string
          promo_price: number | null
          sort_order: number
          stock: number | null
          stock_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          price?: number
          product_id: string
          promo_price?: number | null
          sort_order?: number
          stock?: number | null
          stock_type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          product_id?: string
          promo_price?: number | null
          sort_order?: number
          stock?: number | null
          stock_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "catalog_products"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_products: {
        Row: {
          category_id: string | null
          created_at: string
          delivery_notes: string | null
          delivery_time: string | null
          description: string | null
          id: string
          is_active: boolean
          is_featured: boolean
          name: string
          price: number
          promo_price: number | null
          sort_order: number
          stock: number | null
          updated_at: string
          user_id: string
          variation_label: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          delivery_notes?: string | null
          delivery_time?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          name: string
          price?: number
          promo_price?: number | null
          sort_order?: number
          stock?: number | null
          updated_at?: string
          user_id: string
          variation_label?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          delivery_notes?: string | null
          delivery_time?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          name?: string
          price?: number
          promo_price?: number | null
          sort_order?: number
          stock?: number | null
          updated_at?: string
          user_id?: string
          variation_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "catalog_products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_settings: {
        Row: {
          body_font: string
          button_bg_color: string
          button_border_style: string
          button_text_color: string
          created_at: string
          header_bg_color: string
          header_text_color: string
          is_active: boolean
          price_color: string
          primary_color: string
          product_border_style: string
          product_buy_button: string
          product_image_shape: string
          product_name_case: string
          product_text_align: string
          slug: string
          template: string
          title_color: string
          title_font: string
          title_weight: string
          updated_at: string
          user_id: string
          whatsapp_message_template: string
        }
        ComputedFields: never
        Insert: {
          body_font?: string
          button_bg_color?: string
          button_border_style?: string
          button_text_color?: string
          created_at?: string
          header_bg_color?: string
          header_text_color?: string
          is_active?: boolean
          price_color?: string
          primary_color?: string
          product_border_style?: string
          product_buy_button?: string
          product_image_shape?: string
          product_name_case?: string
          product_text_align?: string
          slug: string
          template?: string
          title_color?: string
          title_font?: string
          title_weight?: string
          updated_at?: string
          user_id: string
          whatsapp_message_template?: string
        }
        Update: {
          body_font?: string
          button_bg_color?: string
          button_border_style?: string
          button_text_color?: string
          created_at?: string
          header_bg_color?: string
          header_text_color?: string
          is_active?: boolean
          price_color?: string
          primary_color?: string
          product_border_style?: string
          product_buy_button?: string
          product_image_shape?: string
          product_name_case?: string
          product_text_align?: string
          slug?: string
          template?: string
          title_color?: string
          title_font?: string
          title_weight?: string
          updated_at?: string
          user_id?: string
          whatsapp_message_template?: string
        }
        Relationships: []
      }
      client_files: {
        Row: {
          client_id: string
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          mime_type: string | null
          order_id: string | null
          uploaded_by: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number
          id?: string
          mime_type?: string | null
          order_id?: string | null
          uploaded_by: string
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          mime_type?: string | null
          order_id?: string | null
          uploaded_by?: string
          user_id?: string
        }
        Relationships: []
      }
      clients: {
        Row: {
          address: string | null
          address_number: string | null
          cep: string | null
          city: string | null
          cpf: string | null
          created_at: string
          email: string | null
          id: string
          landmark: string | null
          name: string
          neighborhood: string | null
          notes: string | null
          portal_token: string
          state: string | null
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_number?: string | null
          cep?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          landmark?: string | null
          name: string
          neighborhood?: string | null
          notes?: string | null
          portal_token?: string
          state?: string | null
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          address_number?: string | null
          cep?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          email?: string | null
          id?: string
          landmark?: string | null
          name?: string
          neighborhood?: string | null
          notes?: string | null
          portal_token?: string
          state?: string | null
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      device_fingerprints: {
        Row: {
          created_at: string | null
          fingerprint_hash: string
          id: string
          ip_address: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fingerprint_hash: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          fingerprint_hash?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string
          expense_date: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          description: string
          expense_date?: string
          id?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string
          expense_date?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          metadata: Json | null
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          metadata?: Json | null
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          metadata?: Json | null
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      order_status_history: {
        Row: {
          created_at: string
          id: string
          new_status: string
          old_status: string | null
          order_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          new_status: string
          old_status?: string | null
          order_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          new_status?: string
          old_status?: string | null
          order_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          amount_pending: number
          amount_received: number
          client_id: string
          created_at: string
          delivery_date: string | null
          delivery_notes: string | null
          id: string
          kanban_position: number
          last_reminder_at: string | null
          order_number: number | null
          quote_id: string
          status: string
          total_cost: number
          total_revenue: number
          tracking_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_pending?: number
          amount_received?: number
          client_id: string
          created_at?: string
          delivery_date?: string | null
          delivery_notes?: string | null
          id?: string
          kanban_position?: number
          last_reminder_at?: string | null
          order_number?: number | null
          quote_id: string
          status?: string
          total_cost?: number
          total_revenue?: number
          tracking_token?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_pending?: number
          amount_received?: number
          client_id?: string
          created_at?: string
          delivery_date?: string | null
          delivery_notes?: string | null
          id?: string
          kanban_position?: number
          last_reminder_at?: string | null
          order_number?: number | null
          quote_id?: string
          status?: string
          total_cost?: number
          total_revenue?: number
          tracking_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_payments: {
        Row: {
          completed_at: string | null
          created_at: string
          csrf_token: string
          expires_at: string
          id: string
          payment_provider_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          csrf_token: string
          expires_at?: string
          id?: string
          payment_provider_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          csrf_token?: string
          expires_at?: string
          id?: string
          payment_provider_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      price_catalogs: {
        Row: {
          configuration: NonNullable<Json>
          created_at: string
          id: string
          name: string
          product_id: string | null
          template_id: string
          thumbnail_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          configuration?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          product_id?: string | null
          template_id?: string
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          configuration?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          product_id?: string | null
          template_id?: string
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "price_catalogs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      product_supplies: {
        Row: {
          created_at: string
          id: string
          product_id: string
          quantity_per_unit: number
          supply_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          quantity_per_unit: number
          supply_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          quantity_per_unit?: number
          supply_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_supplies_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_supplies_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supply_low_stock"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_supplies_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supply_stock"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          calculation_id: string | null
          category_id: string | null
          cost: number
          created_at: string
          default_quantity: number
          description: string | null
          finish: string | null
          id: string
          image_path: string | null
          image_url: string | null
          is_active: boolean
          material: string | null
          name: string
          price_tiers: NonNullable<Json>
          print_type: string | null
          production_time: string | null
          size: string | null
          unit_price: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calculation_id?: string | null
          category_id?: string | null
          cost?: number
          created_at?: string
          default_quantity?: number
          description?: string | null
          finish?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          is_active?: boolean
          material?: string | null
          name: string
          price_tiers?: NonNullable<Json>
          print_type?: string | null
          production_time?: string | null
          size?: string | null
          unit_price?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          calculation_id?: string | null
          category_id?: string | null
          cost?: number
          created_at?: string
          default_quantity?: number
          description?: string | null
          finish?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          is_active?: boolean
          material?: string | null
          name?: string
          price_tiers?: NonNullable<Json>
          print_type?: string | null
          production_time?: string | null
          size?: string | null
          unit_price?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          company_address: string | null
          company_address_number: string | null
          company_cep: string | null
          company_city: string | null
          company_document: string | null
          company_email: string | null
          company_full_address: string | null
          company_name: string | null
          company_neighborhood: string | null
          company_phone: string | null
          company_state: string | null
          created_at: string
          email: string | null
          id: string
          infinitypay_url: string | null
          logo_scale: number
          logo_url: string | null
          monthly_edits_count: number
          monthly_edits_reset_at: string
          pix_key: string | null
          plan: string
          plan_id: string
          profile_image_url: string | null
          reminder_days: number
          store_name: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_canceled_at: string | null
          subscription_current_period_end: string | null
          subscription_status: string | null
          system_color: string | null
          trial_ends_at: string | null
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          company_address?: string | null
          company_address_number?: string | null
          company_cep?: string | null
          company_city?: string | null
          company_document?: string | null
          company_email?: string | null
          company_full_address?: string | null
          company_name?: string | null
          company_neighborhood?: string | null
          company_phone?: string | null
          company_state?: string | null
          created_at?: string
          email?: string | null
          id?: string
          infinitypay_url?: string | null
          logo_scale?: number
          logo_url?: string | null
          monthly_edits_count?: number
          monthly_edits_reset_at?: string
          pix_key?: string | null
          plan?: string
          plan_id?: string
          profile_image_url?: string | null
          reminder_days?: number
          store_name?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_canceled_at?: string | null
          subscription_current_period_end?: string | null
          subscription_status?: string | null
          system_color?: string | null
          trial_ends_at?: string | null
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          company_address?: string | null
          company_address_number?: string | null
          company_cep?: string | null
          company_city?: string | null
          company_document?: string | null
          company_email?: string | null
          company_full_address?: string | null
          company_name?: string | null
          company_neighborhood?: string | null
          company_phone?: string | null
          company_state?: string | null
          created_at?: string
          email?: string | null
          id?: string
          infinitypay_url?: string | null
          logo_scale?: number
          logo_url?: string | null
          monthly_edits_count?: number
          monthly_edits_reset_at?: string
          pix_key?: string | null
          plan?: string
          plan_id?: string
          profile_image_url?: string | null
          reminder_days?: number
          store_name?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_canceled_at?: string | null
          subscription_current_period_end?: string | null
          subscription_status?: string | null
          system_color?: string | null
          trial_ends_at?: string | null
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_followup_logs: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_rendered: string | null
          quote_id: string
          sent_at: string
          status: string
          user_id: string
          whatsapp_message_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_rendered?: string | null
          quote_id: string
          sent_at?: string
          status: string
          user_id: string
          whatsapp_message_id?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_rendered?: string | null
          quote_id?: string
          sent_at?: string
          status?: string
          user_id?: string
          whatsapp_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quote_followup_logs_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_followup_settings: {
        Row: {
          business_days_only: boolean
          created_at: string
          delay_hours: number
          enabled: boolean
          message_template: string
          send_window_end: string
          send_window_start: string
          timezone: string
          updated_at: string
          user_id: string
          whatsapp_template_lang: string
          whatsapp_template_name: string
        }
        ComputedFields: never
        Insert: {
          business_days_only?: boolean
          created_at?: string
          delay_hours?: number
          enabled?: boolean
          message_template?: string
          send_window_end?: string
          send_window_start?: string
          timezone?: string
          updated_at?: string
          user_id: string
          whatsapp_template_lang?: string
          whatsapp_template_name?: string
        }
        Update: {
          business_days_only?: boolean
          created_at?: string
          delay_hours?: number
          enabled?: boolean
          message_template?: string
          send_window_end?: string
          send_window_start?: string
          timezone?: string
          updated_at?: string
          user_id?: string
          whatsapp_template_lang?: string
          whatsapp_template_name?: string
        }
        Relationships: []
      }
      quote_responses: {
        Row: {
          action: string
          comment: string | null
          created_at: string
          id: string
          ip_address: string | null
          quote_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          comment?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          quote_id: string
        }
        Update: {
          action?: string
          comment?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          quote_id?: string
        }
        Relationships: []
      }
      quotes: {
        Row: {
          calculation_id: string | null
          client_id: string
          client_marked_paid_at: string | null
          client_marked_paid_method: string | null
          client_responded_at: string | null
          created_at: string
          description: string | null
          discount_type: string | null
          discount_value: number | null
          followup_scheduled_at: string | null
          followup_sent_count: number
          id: string
          items: Json | null
          last_reminder_at: string | null
          notes: string | null
          product_name: string | null
          public_token: string
          quantity: number | null
          quote_number: number | null
          raw_data: Json | null
          sent_at: string | null
          shipping_value: number | null
          status: string
          subtotal: number | null
          total_value: number
          unit_value: number | null
          updated_at: string
          user_id: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          calculation_id?: string | null
          client_id: string
          client_marked_paid_at?: string | null
          client_marked_paid_method?: string | null
          client_responded_at?: string | null
          created_at?: string
          description?: string | null
          discount_type?: string | null
          discount_value?: number | null
          followup_scheduled_at?: string | null
          followup_sent_count?: number
          id?: string
          items?: Json | null
          last_reminder_at?: string | null
          notes?: string | null
          product_name?: string | null
          public_token?: string
          quantity?: number | null
          quote_number?: number | null
          raw_data?: Json | null
          sent_at?: string | null
          shipping_value?: number | null
          status?: string
          subtotal?: number | null
          total_value: number
          unit_value?: number | null
          updated_at?: string
          user_id: string
          valid_until?: string | null
        }
        Update: {
          calculation_id?: string | null
          client_id?: string
          client_marked_paid_at?: string | null
          client_marked_paid_method?: string | null
          client_responded_at?: string | null
          created_at?: string
          description?: string | null
          discount_type?: string | null
          discount_value?: number | null
          followup_scheduled_at?: string | null
          followup_sent_count?: number
          id?: string
          items?: Json | null
          last_reminder_at?: string | null
          notes?: string | null
          product_name?: string | null
          public_token?: string
          quantity?: number | null
          quote_number?: number | null
          raw_data?: Json | null
          sent_at?: string | null
          shipping_value?: number | null
          status?: string
          subtotal?: number | null
          total_value?: number
          unit_value?: number | null
          updated_at?: string
          user_id?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          action_type: string
          blocked_until: string | null
          created_at: string | null
          id: string
          identifier: string
          request_count: number | null
          window_start: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          blocked_until?: string | null
          created_at?: string | null
          id?: string
          identifier: string
          request_count?: number | null
          window_start?: string | null
        }
        Update: {
          action_type?: string
          blocked_until?: string | null
          created_at?: string | null
          id?: string
          identifier?: string
          request_count?: number | null
          window_start?: string | null
        }
        Relationships: []
      }
      receivables: {
        Row: {
          amount: number
          amount_paid: number
          created_at: string
          due_date: string
          id: string
          installment_number: number
          installment_total: number
          notes: string | null
          order_id: string
          paid_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          amount_paid?: number
          created_at?: string
          due_date: string
          id?: string
          installment_number?: number
          installment_total?: number
          notes?: string | null
          order_id: string
          paid_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          amount_paid?: number
          created_at?: string
          due_date?: string
          id?: string
          installment_number?: number
          installment_total?: number
          notes?: string | null
          order_id?: string
          paid_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      security_logs: {
        Row: {
          created_at: string | null
          event_description: string | null
          event_type: string
          id: string
          ip_address: string | null
          metadata: Json | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_description?: string | null
          event_type: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_description?: string | null
          event_type?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      subscription_plans: {
        Row: {
          can_export: boolean | null
          created_at: string | null
          id: string
          max_calculations: number
          name: string
        }
        ComputedFields: never
        Insert: {
          can_export?: boolean | null
          created_at?: string | null
          id?: string
          max_calculations: number
          name: string
        }
        Update: {
          can_export?: boolean | null
          created_at?: string | null
          id?: string
          max_calculations?: number
          name?: string
        }
        Relationships: []
      }
      supply_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      supply_movements: {
        Row: {
          created_at: string
          id: string
          order_id: string | null
          quantity: number
          reason: string | null
          supply_id: string
          type: string
          unit_cost: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id?: string | null
          quantity: number
          reason?: string | null
          supply_id: string
          type: string
          unit_cost?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string | null
          quantity?: number
          reason?: string | null
          supply_id?: string
          type?: string
          unit_cost?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supply_movements_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supply_low_stock"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supply_movements_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supply_stock"
            referencedColumns: ["id"]
          },
        ]
      }
      supply_stock: {
        Row: {
          category_id: string | null
          created_at: string
          expiry_date: string | null
          id: string
          is_active: boolean
          min_alert: number
          name: string
          notes: string | null
          quantity: number
          type: string
          unit: string
          unit_cost: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          expiry_date?: string | null
          id?: string
          is_active?: boolean
          min_alert?: number
          name: string
          notes?: string | null
          quantity?: number
          type: string
          unit?: string
          unit_cost?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          expiry_date?: string | null
          id?: string
          is_active?: boolean
          min_alert?: number
          name?: string
          notes?: string | null
          quantity?: number
          type?: string
          unit?: string
          unit_cost?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supply_stock_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "supply_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_messages: {
        Row: {
          author_role: string
          created_at: string
          id: string
          message: string
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_role?: string
          created_at?: string
          id?: string
          message: string
          ticket_id: string
          user_id: string
        }
        Update: {
          author_role?: string
          created_at?: string
          id?: string
          message?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          category: string
          created_at: string
          email: string
          id: string
          message: string
          priority: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          email: string
          id?: string
          message: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          created_at: string
          email: string
          id: string
          last_login: string | null
          must_change_password: boolean
          name: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          last_login?: string | null
          must_change_password?: boolean
          name?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          last_login?: string | null
          must_change_password?: boolean
          name?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_integrations: {
        Row: {
          access_token: string
          business_name: string | null
          connected_at: string
          created_at: string
          last_error: string | null
          phone_display: string | null
          phone_number_id: string
          status: string
          token_type: string
          updated_at: string
          user_id: string
          waba_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          business_name?: string | null
          connected_at?: string
          created_at?: string
          last_error?: string | null
          phone_display?: string | null
          phone_number_id: string
          status?: string
          token_type?: string
          updated_at?: string
          user_id: string
          waba_id: string
        }
        Update: {
          access_token?: string
          business_name?: string | null
          connected_at?: string
          created_at?: string
          last_error?: string | null
          phone_display?: string | null
          phone_number_id?: string
          status?: string
          token_type?: string
          updated_at?: string
          user_id?: string
          waba_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      pending_payments_safe: {
        Row: {
          completed_at: string | null
          created_at: string | null
          expires_at: string | null
          id: string | null
          status: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      supply_low_stock: {
        Row: {
          alert_type: string | null
          expiry_date: string | null
          id: string | null
          min_alert: number | null
          name: string | null
          quantity: number | null
          type: string | null
          unit: string | null
          unit_cost: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type?: never
          expiry_date?: string | null
          id?: string | null
          min_alert?: number | null
          name?: string | null
          quantity?: number | null
          type?: string | null
          unit?: string | null
          unit_cost?: number | null
          user_id?: string | null
        }
        Update: {
          alert_type?: never
          expiry_date?: string | null
          id?: string | null
          min_alert?: number | null
          name?: string | null
          quantity?: number | null
          type?: string | null
          unit?: string | null
          unit_cost?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      whatsapp_integration_status: {
        Row: {
          business_name: string | null
          connected_at: string | null
          last_error: string | null
          phone_display: string | null
          phone_number_id: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
          waba_id: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          connected_at?: string | null
          last_error?: string | null
          phone_display?: string | null
          phone_number_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
          waba_id?: string | null
        }
        Update: {
          business_name?: string | null
          connected_at?: string | null
          last_error?: string | null
          phone_display?: string | null
          phone_number_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
          waba_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      activate_monthly_subscription: {
        Args: {
          p_current_period_end: string
          p_status: string
          p_stripe_customer_id: string
          p_stripe_subscription_id: string
          p_user_id: string
        }
        Returns: Json
      }
      check_device_fingerprint: {
        Args: {
          p_fingerprint_hash: string
          p_ip_address?: string
          p_user_agent?: string
          p_user_id: string
        }
        Returns: Json
      }
      check_edit_limit: { Args: { p_user_id: string }; Returns: Json }
      check_rate_limit: {
        Args: {
          p_action_type: string
          p_identifier: string
          p_max_requests?: number
          p_window_seconds?: number
        }
        Returns: Json
      }
      cleanup_expired_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      confirm_payment_webhook: {
        Args: {
          p_amount?: number
          p_payment_provider_id: string
          p_user_email?: string
        }
        Returns: Json
      }
      consume_supplies_for_order: {
        Args: { p_order_id: string }
        Returns: undefined
      }
      consume_supply: {
        Args: {
          p_order_id?: string
          p_quantity: number
          p_reason?: string
          p_supply_id: string
        }
        Returns: undefined
      }
      create_notification: {
        Args: {
          p_body?: string
          p_link?: string
          p_metadata?: Json
          p_title: string
          p_type: string
          p_user_id: string
        }
        Returns: string
      }
      get_client_portal: { Args: { p_token: string }; Returns: Json }
      get_client_portal_file_meta: {
        Args: { p_file_id: string; p_token: string }
        Returns: Json
      }
      get_free_plan_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_order_by_tracking_token: { Args: { p_token: string }; Returns: Json }
      get_public_catalog: { Args: { p_slug: string }; Returns: Json }
      get_quote_by_token: { Args: { p_token: string }; Returns: Json }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_edit_count: { Args: { p_user_id: string }; Returns: undefined }
      list_client_portal_files: {
        Args: { p_order_id?: string; p_token: string }
        Returns: Json
      }
      log_security_event: {
        Args: {
          p_description: string
          p_event_type: string
          p_ip_address?: string
          p_metadata?: Json
          p_user_agent?: string
          p_user_id: string
        }
        Returns: undefined
      }
      mark_quote_client_responded: {
        Args: { p_quote_id: string }
        Returns: Json
      }
      mark_quote_paid_by_token: {
        Args: { p_method: string; p_token: string }
        Returns: Json
      }
      mark_quote_sent: { Args: { p_quote_id: string }; Returns: Json }
      register_client_portal_upload: {
        Args: {
          p_file_name: string
          p_file_path: string
          p_mime: string
          p_order_id: string
          p_size: number
          p_token: string
        }
        Returns: Json
      }
      respond_to_quote_by_token: {
        Args: { p_action: string; p_comment?: string; p_token: string }
        Returns: Json
      }
      restock_supply: {
        Args: {
          p_quantity: number
          p_reason?: string
          p_supply_id: string
          p_unit_cost?: number
        }
        Returns: undefined
      }
      update_subscription_status: {
        Args: {
          p_canceled_at?: string
          p_current_period_end: string
          p_status: string
          p_stripe_subscription_id: string
        }
        Returns: Json
      }
      validate_user_plan: {
        Args: { p_feature: string; p_user_id: string }
        Returns: Json
      }
      verify_and_complete_payment: {
        Args: { p_csrf_token: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "support" | "finance"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "support", "finance"],
    },
  },
} as const
