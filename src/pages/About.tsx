import { Award, Users, Car, ThumbsUp } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Car, value: '500+', label: 'Véhicules' },
    { icon: Users, value: '10000+', label: 'Clients Satisfaits' },
    { icon: Award, value: '15+', label: 'Années d\'Expérience' },
    { icon: ThumbsUp, value: '98%', label: 'Satisfaction Client' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            À Propos de Nous
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leader de la location de véhicules à Madagascar depuis plus de 15 ans
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-16 h-16  bg-opacity-10 rounded-full mb-4">
                <stat.icon className="h-8 w-8 text-[#00cc00]" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/97079/pexels-photo-97079.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="About"
              className="rounded-xl shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Histoire</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Fondée en 2025, RapideRent est devenue la référence en matière de location de véhicules à Madagascar.
              Notre mission est de fournir à nos clients des véhicules de qualité, un service exceptionnel et des tarifs compétitifs.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Avec une flotte de plus de 100 véhicules régulièrement entretenus et une équipe dévouée, nous nous engageons
              à rendre chaque location aussi simple et agréable que possible.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Que vous ayez besoin d'un véhicule pour quelques heures, quelques jours ou plusieurs mois,
              nous avons la solution parfaite pour vous.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00cc00] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ThumbsUp className="h-8 w-8 text-[#00cc00]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">
                Nous nous efforçons d'offrir le meilleur service à chaque interaction
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00cc00] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-[#00cc00]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Confiance</h3>
              <p className="text-gray-600">
                La transparence et l'honnêteté sont au cœur de notre activité
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00cc00] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-[#00cc00]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                Nous investissons constamment pour améliorer nos services
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
