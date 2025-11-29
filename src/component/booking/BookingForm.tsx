
import { Download } from "lucide-react"

const BookingForm = () => {
 

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#00cc00] text-white px-4">
      {/* Titre */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
        Your all needs
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
        everyday app
      </h2>

      {/* Section QR codes */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-10">
        {/* Google Play */}
        <div className="flex flex-col items-center bg-white rounded-2xl p-4 shadow-lg">
          <img
            src="/images/android.JPG"
            alt="QR Code Google Play"
            className="w-40 h-40 mb-3"
          />
          
          <img
            src="/images/play_store.png"
            alt="Google Play"
            className="h-16 object-contain"
          />
          
        </div>

        {/* App Store */}
        <div className="flex flex-col items-center bg-white rounded-2xl p-4 shadow-lg">
          <img
            src="/images/phone.JPG"
            alt="QR Code App Store"
            className="w-40 h-40 mb-3"
          />
          <img src="/images/app_store.png" alt="App Store" className="h-10" />
        </div>
      </div>

      {/* Bouton Télécharger l’APK */}
      <button className="flex items-center gap-2 bg-white text-[#00cc00] font-semibold py-3 px-6 rounded-xl shadow hover:bg-gray-100 transition">
        <Download className="w-5 h-5" />
        Télécharger l’APK
      </button>
    </div>
  );
};

export default BookingForm;
