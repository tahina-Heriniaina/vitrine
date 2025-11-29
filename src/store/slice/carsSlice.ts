import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Car, CarFilters } from '../../types/index'

interface CarsState {
  cars: Car[];
  filteredCars: Car[];
  selectedCar: Car | null;
  filters: CarFilters;
  loading: boolean;
}

const initialState: CarsState = {
  cars: [
    {
      id: '1',
      name: 'Toyota Corolla',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2024,
      price: 45000,
      image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'economy',
      transmission: 'automatic',
      fuel: 'petrol',
      seats: 5,
      doors: 4,
      available: true,
      features: ['Climatisation', 'GPS', 'Bluetooth', 'USB']
    },
    {
      id: '2',
      name: 'Mercedes-Benz S-Class',
      brand: 'Mercedes-Benz',
      model: 'S-Class',
      year: 2024,
      price: 150000,
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'luxury',
      transmission: 'automatic',
      fuel: 'petrol',
      seats: 5,
      doors: 4,
      available: true,
      features: ['Climatisation', 'GPS', 'Bluetooth', 'Cuir', 'Toit ouvrant', 'Caméra']
    },
    {
      id: '3',
      name: 'Toyota Land Cruiser',
      brand: 'Toyota',
      model: 'Land Cruiser',
      year: 2024,
      price: 120000,
      image: 'https://images.pexels.com/photos/1595475/pexels-photo-1595475.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'suv',
      transmission: 'automatic',
      fuel: 'diesel',
      seats: 7,
      doors: 5,
      available: true,
      features: ['4x4', 'Climatisation', 'GPS', 'Bluetooth', '7 places']
    },
    {
      id: '4',
      name: 'BMW M4',
      brand: 'BMW',
      model: 'M4',
      year: 2024,
      price: 180000,
      image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'sport',
      transmission: 'automatic',
      fuel: 'petrol',
      seats: 4,
      doors: 2,
      available: true,
      features: ['Sport', 'GPS', 'Bluetooth', 'Cuir', 'Performance']
    },
    {
      id: '5',
      name: 'Renault Clio',
      brand: 'Renault',
      model: 'Clio',
      year: 2023,
      price: 35000,
      image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'economy',
      transmission: 'manual',
      fuel: 'petrol',
      seats: 5,
      doors: 4,
      available: true,
      features: ['Climatisation', 'Bluetooth', 'USB']
    },
    {
      id: '6',
      name: 'Tesla Model 3',
      brand: 'Tesla',
      model: 'Model 3',
      year: 2024,
      price: 200000,
      image: 'https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'luxury',
      transmission: 'automatic',
      fuel: 'electric',
      seats: 5,
      doors: 4,
      available: true,
      features: ['Électrique', 'Autopilot', 'GPS', 'Écran tactile', 'Caméra']
    }
  ],
  filteredCars: [],
  selectedCar: null,
  filters: {
    category: 'all',
    transmission: 'all',
    priceRange: [0, 300000],
    seats: 0
  },
  loading: false
};

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<CarFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
      carsSlice.caseReducers.applyFilters(state);
    },
    applyFilters: (state) => {
      state.filteredCars = state.cars.filter(car => {
        const categoryMatch = state.filters.category === 'all' || car.category === state.filters.category;
        const transmissionMatch = state.filters.transmission === 'all' || car.transmission === state.filters.transmission;
        const priceMatch = car.price >= state.filters.priceRange[0] && car.price <= state.filters.priceRange[1];
        const seatsMatch = state.filters.seats === 0 || car.seats >= state.filters.seats;

        return categoryMatch && transmissionMatch && priceMatch && seatsMatch;
      });
    },
    selectCar: (state, action: PayloadAction<string>) => {
      state.selectedCar = state.cars.find(car => car.id === action.payload) || null;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.filteredCars = state.cars;
    }
  }
});

export const { setFilters, applyFilters, selectCar, clearFilters } = carsSlice.actions;
export default carsSlice.reducer;
