import React from 'react';
import { ChevronRight, Car } from 'lucide-react';

const WelcomePage = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-white">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
                <Car size={64} className="text-white" />
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
              Luxury Car
              <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Showroom
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
              Découvrez notre collection exclusive de véhicules de prestige
            </p>
          </div>

          <button
            onClick={() => setCurrentPage('login')}
            className="group mt-12 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            Commencer l'expérience
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-10 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-20 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-700"></div>
      </div>
    </div>
  );
};

export default WelcomePage;