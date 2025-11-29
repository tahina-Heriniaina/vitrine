import { Shield, Clock, DollarSign, Headphones } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: 'Assurance Complète',
      description: 'Tous nos véhicules sont assurés pour votre tranquillité d\'esprit'
    },
    {
      icon: Clock,
      title: 'Disponibilité 24/7',
      description: 'Service client disponible à tout moment pour vous assister'
    },
    {
      icon: DollarSign,
      title: 'Prix Compétitifs',
      description: 'Les meilleurs tarifs du marché avec transparence totale'
    },
    {
      icon: Headphones,
      title: 'Support Client',
      description: 'Une équipe dédiée pour répondre à toutes vos questions'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Pourquoi Nous Choisir ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nous offrons bien plus qu'une simple location de voiture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#00cc00] bg-opacity-10 rounded-full mb-6 group-hover:bg-[#00cc00] transition-colors">
                <feature.icon className="h-8 w-8 text-[#00cc00] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
