export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | string

export interface Product {
  id: string
  name_ar: string
  name_en: string
  description_ar?: string | null
  description_en?: string | null
  category?: string | null
  category_ar?: string | null
  category_en?: string | null
  price: number | string
  unit?: string | null
  unit_ar?: string | null
  unit_en?: string | null
  stock_status?: StockStatus | null
  in_stock?: boolean | null
  stock_qty?: number | null
  image_url?: string | null
  images?: string[] | null
  is_featured?: boolean | null
  is_active?: boolean | null
  sort_order?: number | null
  created_at?: string
  updated_at?: string
}

export interface SiteContent {
  id?: string
  hero_badge_ar?: string | null
  hero_badge_en?: string | null
  hero_title_ar?: string | null
  hero_title_en?: string | null
  hero_subtitle_ar?: string | null
  hero_subtitle_en?: string | null
  hero_bg_url?: string | null
  goal_title_ar?: string | null
  goal_title_en?: string | null
  goal_mission_ar?: string | null
  goal_mission_en?: string | null
  goal_vision_ar?: string | null
  goal_vision_en?: string | null
  goal_values_ar?: string | null
  goal_values_en?: string | null
  /** Legacy / flexible fields */
  key?: string
  section?: string | null
  title_ar?: string | null
  title_en?: string | null
  body_ar?: string | null
  body_en?: string | null
  content_ar?: string | null
  content_en?: string | null
  mission_ar?: string | null
  mission_en?: string | null
  vision_ar?: string | null
  vision_en?: string | null
  values_ar?: string | null
  values_en?: string | null
  updated_at?: string
}

export interface ContactChannel {
  intl?: string
  number?: string
  label_ar?: string
  label_en?: string
}

export interface ContactSettings {
  id?: string
  order_whatsapp_number?: string | null
  order_whatsapp_display?: string | null
  whatsapp_number?: string | null
  whatsapp_numbers?: string | ContactChannel[] | null
  phone_number?: string | null
  phone_numbers?: string | ContactChannel[] | null
  factory_address?: string | null
  factory_address_ar?: string | null
  factory_address_en?: string | null
  address_ar?: string | null
  address_en?: string | null
  map_link?: string | null
  map_url?: string | null
  working_hours?: string | null
  working_hours_ar?: string | null
  working_hours_en?: string | null
  facebook_link?: string | null
  facebook_url?: string | null
  email?: string | null
  updated_at?: string
}

export interface PromoBanner {
  id: string
  slot_order: number
  badge_ar?: string | null
  badge_en?: string | null
  title_ar: string
  title_en: string
  subtitle_ar?: string | null
  subtitle_en?: string | null
  image_url?: string | null
  is_active?: boolean | null
  updated_at?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export type Lang = 'ar' | 'en'
export type ThemeMode = 'dark' | 'light'
