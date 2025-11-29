import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type{ RootState } from '../store/store';
import { applyFilters } from '../store/slice/carsSlice';
import CarCard from '../component/cars/CarsCard';
import CarFilters from '../component/cars/CarFilters';

const Cars = () => {
  const dispatch = useDispatch();
  const { filteredCars, cars } = useSelector((state: RootState) => state.cars);
  const displayCars = filteredCars.length > 0 ? filteredCars : cars;

  useEffect(() => {
    dispatch(applyFilters());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Notre Flotte de Véhicules
          </h1>
          <p className="text-xl text-gray-600">
            Découvrez nos {cars.length} véhicules disponibles
          </p>
        </div>

        <CarFilters />

        {displayCars.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">Aucun véhicule ne correspond à vos critères.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
