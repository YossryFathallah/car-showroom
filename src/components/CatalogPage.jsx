import React, { useState } from 'react';
import { Car, MapPin, Clock, Calendar, Gauge, Fuel, Palette, ChevronRight } from 'lucide-react';
import { carsData } from '../data/carsData';
import CarModal from './CarModal';

const CatalogPage = ({ setCurrentPage, formData }) => {
  const [selectedCar, setSelectedCar] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <header className="bg-black/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Car size={32} className="text-purple-500" />
            <div>
              <span className="text-2xl font-bold text-white block">Catalogue Premium</span>
              <span className="text-sm text-gray-400">Bienvenue {formData.nom}</span>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('welcome')}
            className="text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/10"
          >
            ← Déconnexion
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">Véhicules Disponibles</h1>
          <p className="text-gray-300 text-lg">Découvrez notre sélection exclusive de {carsData.length} véhicules de prestige</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {carsData.map((car) => (
            <div
              key={car.id}
              className="group bg-white/5 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                
                <div className="absolute top-4 right-4">
                  {car.disponible ? (
                    <span className="px-4 py-2 bg-green-500/90 backdrop-blur-sm text-white rounded-full text-sm font-semibold flex items-center gap-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      Disponible
                    </span>
                  ) : (
                    <span className="px-4 py-2 bg-orange-500/90 backdrop-blur-sm text-white rounded-full text-sm font-semibold">
                      Réservé
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-4">
                  <p className="text-4xl font-bold text-white drop-shadow-lg">{car.price}</p>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">{car.name}</h3>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-start gap-2 text-gray-300">
                    <MapPin size={18} className="text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-sm">{car.location}</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-300">
                    <Clock size={18} className="text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-sm">{car.tempsDisponible}</span>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{car.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-4 p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-400">Année</p>
                      <p className="text-white font-semibold">{car.annee}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge size={16} className="text-yellow-400" />
                    <div>
                      <p className="text-xs text-gray-400">Kilométrage</p>
                      <p className="text-white font-semibold">{car.kilometrage}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel size={16} className="text-green-400" />
                    <div>
                      <p className="text-xs text-gray-400">Carburant</p>
                      <p className="text-white font-semibold">{car.carburant}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Palette size={16} className="text-purple-400" />
                    <div>
                      <p className="text-xs text-gray-400">Couleur</p>
                      <p className="text-white font-semibold">{car.couleur}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {car.specs.map((spec, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium border border-purple-500/30">
                      {spec}
                    </span>
                  ))}
                </div>
                
                <button
                  onClick={() => setSelectedCar(car)}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Voir tous les détails
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </div>
  );
};

export default CatalogPage;