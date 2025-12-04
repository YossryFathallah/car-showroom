import React from 'react';
import { ChevronRight, Car, User } from 'lucide-react';
import { carsData } from '../data/carsData';

const DashboardPage = ({ setCurrentPage, formData }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Car size={32} className="text-purple-500" />
            <span className="text-2xl font-bold text-white">Luxury Showroom</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-white font-semibold">{formData.nom}</p>
              <p className="text-gray-400 text-sm">{formData.email}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Votre Collection de Rêve
          </h1>
          <p className="text-xl text-gray-300">
            Explorez les véhicules les plus prestigieux du marché
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <p className="text-gray-300 mb-2">Véhicules disponibles</p>
            <p className="text-4xl font-bold text-white">{carsData.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <p className="text-gray-300 mb-2">Prix moyen</p>
            <p className="text-4xl font-bold text-white">190K€</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <p className="text-gray-300 mb-2">Marques premium</p>
            <p className="text-4xl font-bold text-white">6</p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => setCurrentPage('catalog')}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 inline-flex items-center gap-2"
          >
            Voir le catalogue
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;