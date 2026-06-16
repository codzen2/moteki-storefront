export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  price: number;
  sale_price: number | null;
  stock: number | null;
  category_id: string | null;
  category_name: string | null;
  is_active: boolean;
  cover_image: string | null;
}

export interface ProductDetail extends Product {
  description: string | null;
  images: string[];
  faqs: FAQ[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface ProductListResponse {
  data: Product[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutRequest {
  items: { product_uuid: string; quantity: number }[];
  customer_first_name: string;
  customer_last_name?: string;
  customer_email?: string;
  customer_phone?: string;
  shipping_address?: string;
  shipping_city?: string;
  shipping_state?: string;
  shipping_postal_code?: string | null;
  shipping_country?: string;
  payment_method: string;
  shipping_method_id?: number;
  coupon_code?: string | null;
  notes?: string;
}

export interface CheckoutResponse {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  payment_method: string;
  total_amount: number;
  redirect_url?: string;
  checkout_url?: string;
  instructions_url?: string;
  status_check_url?: string;
}

export interface Order {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  payment_method: string;
  total_amount: number;
  tracking_number: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_country: string;
  customer_first_name: string;
  customer_email: string;
  created_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  name: string;
  sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}
