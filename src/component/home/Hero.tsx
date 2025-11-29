import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Bghero from '../../../public/images/back.jpg'

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
    src={Bghero}
    alt="Hero"
    className="w-full h-full object-cover mix-blend-multiply"
    style={{ backgroundColor: "" }}
  />
      </div>

      <div className="container mx-auto px-4 z-10 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Louez Votre Voiture<br />
          <span className="text-[#00cc00]">En Toute Simplicité</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
          Découvrez notre large gamme de véhicules pour tous vos besoins. Prix compétitifs et service de qualité.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/cars"
            className="bg-[#00cc00] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#00b300] transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <span>Voir nos véhicules</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/contact"
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105"
          >
            Nous contacter
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
