import type { Car as CarType } from '../../types/index';
import { Users, Fuel, Settings, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CarCardProps {
  car: CarType;
}

const CarCard = ({ car }: CarCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-[#00cc00] text-white px-3 py-1 rounded-full text-sm font-semibold">
          {car.available ? 'Disponible' : 'Loué'}
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{car.name}</h3>
          <p className="text-gray-600">{car.brand} - {car.year}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-gray-600">
            <Users className="h-5 w-5 text-[#00cc00]" />
            <span className="text-sm">{car.seats} places</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Settings className="h-5 w-5 text-[#00cc00]" />
            <span className="text-sm capitalize">{car.transmission}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Fuel className="h-5 w-5 text-[#00cc00]" />
            <span className="text-sm capitalize">{car.fuel}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="h-5 w-5 text-[#00cc00]" />
            <span className="text-sm">{car.doors} portes</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <p className="text-sm text-gray-600">À partir de</p>
            <p className="text-2xl font-bold text-[#00cc00]">
              {car.price.toLocaleString()} Ar
              <span className="text-sm text-gray-600 font-normal">/jour</span>
            </p>
          </div>
          <Link
            to={`/booking?carId=${car.id}`}
            className="bg-[#00cc00] text-white px-6 py-3 rounded-lg hover:bg-[#00b300] transition-colors font-semibold"
          >
            Réserver
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
