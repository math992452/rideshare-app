export type UserType = 'passenger' | 'driver';
export type OrderStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
export type PaymentMethod = 'credit_card' | 'debit_card' | 'wallet';
export type PaymentStatus = 'pending' | 'completed' | 'failed';

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  user_type: UserType;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Driver {
  id: string;
  user_id: string;
  license_number: string;
  license_expiry: string;
  vehicle_plate: string;
  vehicle_model: string;
  vehicle_color: string;
  vehicle_seats: number;
  is_online: boolean;
  current_latitude?: number;
  current_longitude?: number;
  rating: number;
  total_rides: number;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface Order {
  id: string;
  passenger_id: string;
  driver_id?: string;
  pickup_address: string;
  dropoff_address: string;
  pickup_latitude: number;
  pickup_longitude: number;
  dropoff_latitude: number;
  dropoff_longitude: number;
  distance_km?: number;
  estimated_duration_minutes?: number;
  base_fare?: number;
  final_fare?: number;
  status: OrderStatus;
  scheduled_at?: string;
  created_at: string;
  started_at?: string;
  completed_at?: string;
  cancelled_reason?: string;
  passenger?: User;
  driver_info?: Driver;
}

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  payment_method: PaymentMethod;
  card_last_four?: string;
  status: PaymentStatus;
  created_at: string;
}

export interface FavoriteDriver {
  id: string;
  passenger_id: string;
  driver_id: string;
  vehicle_plate: string;
  notes?: string;
  created_at: string;
  driver?: Driver;
}

export interface RouteSummary {
  distance_km: number;
  estimated_duration_minutes: number;
  base_fare: number;
}

export interface PlaceDetails {
  address: string;
  latitude: number;
  longitude: number;
}
