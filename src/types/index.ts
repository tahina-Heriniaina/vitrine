export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  category: 'economy' | 'luxury' | 'suv' | 'sport';
  transmission: 'automatic' | 'manual';
  fuel: 'petrol' | 'diesel' | 'electric' | 'hybrid';
  seats: number;
  doors: number;
  available: boolean;
  features: string[];
}

export interface Booking {
  id: string;
  carId: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface AppState {
  cars: Car[];
  selectedCar: Car | null;
  filters: CarFilters;
  booking: Partial<Booking>;
}

export interface CarFilters {
  category: string;
  transmission: string;
  priceRange: [number, number];
  seats: number;
}
