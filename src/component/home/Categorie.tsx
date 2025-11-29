import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setFilters } from '../../store/slice/carsSlice';

const Categories = () => {
  const dispatch = useDispatch();

  const categories = [
    {
      id: 'economy',
      name: 'Cars',
      image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Petites voitures, idéales pour la ville'
    },
    {
      id: 'luxury',
      name: 'Luxe',
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Confort et élégance premium'
    },
    {
      id: 'suv',
      name: 'SUV',
      image: '/images/voiture1.jpg',
      description: 'Spacieux et robustes'
    },
    {
      id: 'sport',
      name: 'Sport',
      image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Performance et style'
    }
  ];

  const handleCategoryClick = (categoryId: string) => {
    dispatch(setFilters({ category: categoryId }));
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nos Catégories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez le véhicule parfait pour vos besoins
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/cars"
              onClick={() => handleCategoryClick(category.id)}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-80 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                <p className="text-gray-200">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
