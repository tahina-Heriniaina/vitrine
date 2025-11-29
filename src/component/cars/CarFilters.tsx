import { useDispatch, useSelector } from 'react-redux';
import { setFilters, clearFilters } from '../../store/slice/carsSlice';
import type { RootState } from '../../store/store';
import { X } from 'lucide-react';

const CarFilters = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.cars.filters);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Filtres</h3>
        <button
          onClick={() => dispatch(clearFilters())}
          className="flex items-center space-x-2 text-gray-600 hover:text-[#00cc00] transition-colors"
        >
          <X className="h-5 w-5" />
          <span>Réinitialiser</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Catégorie
          </label>
          <select
            value={filters.category}
            onChange={(e) => dispatch(setFilters({ category: e.target.value }))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00cc00] focus:border-transparent outline-none"
          >
            <option value="all">Toutes</option>
            <option value="economy">Économique</option>
            <option value="luxury">Luxe</option>
            <option value="suv">SUV</option>
            <option value="sport">Sport</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Transmission
          </label>
          <select
            value={filters.transmission}
            onChange={(e) => dispatch(setFilters({ transmission: e.target.value }))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00cc00] focus:border-transparent outline-none"
          >
            <option value="all">Toutes</option>
            <option value="automatic">Automatique</option>
            <option value="manual">Manuelle</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre de places
          </label>
          <select
            value={filters.seats}
            onChange={(e) => dispatch(setFilters({ seats: parseInt(e.target.value) }))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00cc00] focus:border-transparent outline-none"
          >
            <option value="0">Tous</option>
            <option value="2">2+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
            <option value="7">7+</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Prix maximum (Ar/jour)
          </label>
          <input
            type="number"
            value={filters.priceRange[1]}
            onChange={(e) => dispatch(setFilters({ priceRange: [0, parseInt(e.target.value)] }))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00cc00] focus:border-transparent outline-none"
            placeholder="300000"
            step="10000"
          />
        </div>
      </div>
    </div>
  );
};

export default CarFilters;
