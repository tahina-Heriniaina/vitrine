import { MapPin, Phone, Mail, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#00cc00]">RapideRent</h3>
            <p className="text-gray-400 mb-4">
              Votre partenaire de confiance pour la location de véhicules à Madagascar.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61574903333284" className="text-gray-400 hover:text-[#00cc00] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
             
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#00cc00] transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/cars" className="text-gray-400 hover:text-[#00cc00] transition-colors">
                  Nos Véhicules
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#00cc00] transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#00cc00] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Location courte durée</li>
              <li className="text-gray-400">Location longue durée</li>
              <li className="text-gray-400">Avec chauffeur</li>
              <li className="text-gray-400">Service aéroport</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin className="h-5 w-5 text-[#00cc00] flex-shrink-0 mt-1" />
                <span>Antananarivo, Madagascar</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-5 w-5 text-[#00cc00]" />
                <span>+261 38 22 684 15</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-5 w-5 text-[#00cc00]" />
                <span>contact@rapide.mg</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400">
            &copy; 2025 Rent. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
