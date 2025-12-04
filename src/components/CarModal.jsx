import React, { useState, useEffect } from 'react';
import { 
  X, MapPin, Clock, Calendar, Gauge, Fuel, Palette, 
  Check, ChevronRight, Phone, ArrowLeft, User, Mail, MessageSquare,
  Sparkles, Car, CalendarCheck
} from 'lucide-react';

const CarModal = ({ car, onClose }) => {
  const [showReservation, setShowReservation] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    date: '',
    heure: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Reset states when car changes
  useEffect(() => {
    setShowReservation(false);
    setSubmitted(false);
    setFormData({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      date: '',
      heure: '',
      message: ''
    });
  }, [car]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (car) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [car]);

  if (!car) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would typically send the data to a server
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  // Reservation Form Interface
  if (showReservation) {
    return (
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto"
        onClick={onClose}
      >
        <div 
          className="bg-gradient-to-br from-slate-900 via-slate-900 to-purple-900/30 rounded-2xl max-w-xl w-full border border-white/10 overflow-hidden my-4 shadow-2xl shadow-purple-500/10 animate-[fadeIn_0.3s_ease-out] max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header with enhanced gradient */}
          <div className="relative h-40 overflow-hidden">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20"></div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            {/* Back button */}
            <button
              onClick={() => setShowReservation(false)}
              className="absolute top-4 left-4 p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/10"
            >
              <ArrowLeft size={20} />
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/10"
            >
              <X size={24} />
            </button>

            {/* Car info badge */}
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Car size={16} className="text-purple-400" />
                    <span className="text-purple-300 text-sm font-medium">Essai Gratuit</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white drop-shadow-lg">{car.name}</h2>
                  <p className="text-purple-400 font-bold text-lg">{car.price}</p>
                </div>
                <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <Sparkles size={16} className="text-yellow-400" />
                  <span className="text-white text-sm font-medium">Premium</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5">
            {submitted ? (
              // Success message with animation
              <div className="text-center py-10">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4 animate-[pulse_2s_ease-in-out_infinite]">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                      <Check size={28} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-green-500/20 rounded-full blur-2xl"></div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Réservation Confirmée !</h3>
                <p className="text-gray-400 mb-4">Nous vous contacterons bientôt pour confirmer votre essai.</p>
                <div className="flex items-center justify-center gap-2 text-green-400">
                  <CalendarCheck size={20} />
                  <span className="font-medium">Confirmation envoyée par email</span>
                </div>
              </div>
            ) : (
              // Reservation form
              <>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-500/20">
                    <CalendarCheck size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Réserver un Essai</h3>
                    <p className="text-gray-400 text-xs">Remplissez le formulaire ci-dessous</p>
                  </div>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-3">
                  {/* Name fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="block text-gray-300 text-sm font-medium mb-2">Prénom</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-purple-500/10 rounded-lg group-focus-within:bg-purple-500/20 transition-colors">
                          <User size={16} className="text-purple-400" />
                        </div>
                        <input
                          type="text"
                          name="prenom"
                          value={formData.prenom}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                          placeholder="Votre prénom"
                        />
                      </div>
                    </div>
                    <div className="group">
                      <label className="block text-gray-300 text-sm font-medium mb-2">Nom</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-purple-500/10 rounded-lg group-focus-within:bg-purple-500/20 transition-colors">
                          <User size={16} className="text-purple-400" />
                        </div>
                        <input
                          type="text"
                          name="nom"
                          value={formData.nom}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-blue-500/10 rounded-lg group-focus-within:bg-blue-500/20 transition-colors">
                          <Mail size={16} className="text-blue-400" />
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>
                    <div className="group">
                      <label className="block text-gray-300 text-sm font-medium mb-2">Téléphone</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-green-500/10 rounded-lg group-focus-within:bg-green-500/20 transition-colors">
                          <Phone size={16} className="text-green-400" />
                        </div>
                        <input
                          type="tel"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500/50 focus:bg-white/10 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                          placeholder="+216 XX XXX XXX"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date and time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="block text-gray-300 text-sm font-medium mb-2">Date souhaitée</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-orange-500/10 rounded-lg group-focus-within:bg-orange-500/20 transition-colors">
                          <Calendar size={16} className="text-orange-400" />
                        </div>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300"
                        />
                      </div>
                    </div>
                    <div className="group">
                      <label className="block text-gray-300 text-sm font-medium mb-2">Heure souhaitée</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-cyan-500/10 rounded-lg group-focus-within:bg-cyan-500/20 transition-colors">
                          <Clock size={16} className="text-cyan-400" />
                        </div>
                        <input
                          type="time"
                          name="heure"
                          value={formData.heure}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-medium mb-2">Message (optionnel)</label>
                    <div className="relative">
                      <div className="absolute left-4 top-4 p-1.5 bg-pink-500/10 rounded-lg group-focus-within:bg-pink-500/20 transition-colors">
                        <MessageSquare size={16} className="text-pink-400" />
                      </div>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full pl-12 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500/50 focus:bg-white/10 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300 resize-none"
                        placeholder="Des questions ou demandes particulières ?"
                      />
                    </div>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 flex items-center justify-center gap-2 mt-5 hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                    <Sparkles size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                    Confirmer la Réservation
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>

                  {/* Trust badges */}
                  <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-white/5 text-xs">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Check size={16} className="text-green-400" />
                      <span>Gratuit</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Check size={16} className="text-green-400" />
                      <span>Sans engagement</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Check size={16} className="text-green-400" />
                      <span>Réponse rapide</span>
                    </div>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
        onClick={onClose}
      >
      <div 
        className="bg-slate-900 rounded-2xl max-w-3xl w-full border border-white/20 overflow-hidden my-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Image */}
        <div className="relative h-56">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

          {/* Bouton fermer */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-3 bg-black/70 backdrop-blur-sm rounded-full text-white hover:bg-black transition-colors"
          >
            <X size={24} />
          </button>

          {/* Badge disponibilité */}
          <div className="absolute top-4 left-4">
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

          {/* Nom & prix */}
          <div className="absolute bottom-4 left-4">
            <h2 className="text-2xl font-bold text-white mb-1">{car.name}</h2>
            <p className="text-3xl font-bold text-purple-400">{car.price}</p>
          </div>
        </div>

        <div className="p-5">

          {/* Localisation & disponibilité */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 p-3 bg-white/5 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <MapPin size={18} className="text-purple-400" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">Localisation</p>
                <p className="text-white font-semibold text-sm">{car.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Clock size={18} className="text-green-400" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">Disponibilité</p>
                <p className="text-white font-semibold text-sm">{car.tempsDisponible}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <h3 className="text-base font-bold text-white mb-2">Description</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{car.description}</p>
          </div>

          {/* Caractéristiques techniques */}
          <div className="mb-4">
            <h3 className="text-base font-bold text-white mb-2">Caractéristiques Techniques</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <div className="p-2.5 bg-white/5 rounded-lg text-center">
                <Calendar size={18} className="text-blue-400 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Année</p>
                <p className="text-white font-bold text-sm">{car.annee}</p>
              </div>

              <div className="p-2.5 bg-white/5 rounded-lg text-center">
                <Gauge size={18} className="text-yellow-400 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Kilométrage</p>
                <p className="text-white font-bold text-sm">{car.kilometrage}</p>
              </div>

              <div className="p-2.5 bg-white/5 rounded-lg text-center">
                <Fuel size={18} className="text-green-400 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Carburant</p>
                <p className="text-white font-bold text-sm">{car.carburant}</p>
              </div>

              <div className="p-2.5 bg-white/5 rounded-lg text-center">
                <Palette size={18} className="text-purple-400 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Couleur</p>
                <p className="text-white font-bold text-sm">{car.couleur}</p>
              </div>
            </div>
          </div>

          {/* Performances */}
          <div className="mb-4">
            <h3 className="text-base font-bold text-white mb-2">Performances</h3>
            <div className="flex flex-wrap gap-2">
              {car.specs.map((spec, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg border border-purple-500/30 text-sm"
                >
                  <Check size={14} className="text-purple-400" />
                  <span className="font-medium">{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Équipements */}
          <div className="mb-4">
            <h3 className="text-base font-bold text-white mb-2">Équipements Premium</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {car.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-300 p-2 bg-white/5 rounded-lg text-sm"
                >
                  <Check size={16} className="text-green-400 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transmission */}
          <div className="mb-4 p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-blue-300 font-medium text-sm">
              <span className="text-gray-400">Transmission :</span> {car.transmission}
            </p>
          </div>

          {/* Boutons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

            {/* Réserver un essai */}
            <button 
              className="py-3 bg-gradient-to-r from-blue-600 to-purple-600 
              text-white rounded-lg font-semibold hover:shadow-lg 
              hover:shadow-purple-500/50 transition-all duration-300 
              flex items-center justify-center gap-2 disabled:opacity-50 
              disabled:cursor-not-allowed"
              disabled={!car.disponible}
              onClick={() => setShowReservation(true)}
            >
              {car.disponible ? 'Réserver un essai' : 'Non disponible'}
              {car.disponible && <ChevronRight size={18} />}
            </button>

            {/* Appeler le vendeur */}
            <button 
              className="py-3 bg-white/10 border border-white/20 text-white 
              rounded-lg font-semibold hover:bg-white/20 transition-all 
              duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              Appeler le vendeur
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default CarModal;
