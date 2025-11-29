import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className=" p-2 rounded-lg">
              <img 
            src="/images/rapide_icon.png" 
            alt="Rapide" 
             className="h-8 w-8 object-contain"
          />
            </div>
            <span className="text-2xl font-bold text-gray-800">Rapide<span className="text-[#00cc00]">Rent</span></span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#00cc00] transition-colors font-medium">
              Accueil
            </Link>
            <Link to="/cars" className="text-gray-700 hover:text-[#00cc00] transition-colors font-medium">
              Nos Véhicules
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#00cc00] transition-colors font-medium">
              À Propos
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-[#00cc00] transition-colors font-medium">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/booking" className="bg-[#00cc00] text-white px-6 py-2 rounded-lg hover:bg-[#00b300] transition-colors font-medium">
              Telecharger l'application
            </Link>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-[#00cc00] transition-colors" onClick={() => setIsMenuOpen(false)}>
                Accueil
              </Link>
              <Link to="/cars" className="text-gray-700 hover:text-[#00cc00] transition-colors" onClick={() => setIsMenuOpen(false)}>
                Nos Véhicules
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-[#00cc00] transition-colors" onClick={() => setIsMenuOpen(false)}>
                À Propos
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#00cc00] transition-colors" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <Link to="/booking" className="bg-[#00cc00] text-white px-6 py-2 rounded-lg hover:bg-[#00b300] transition-colors text-center" onClick={() => setIsMenuOpen(false)}>
                Réserver
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
