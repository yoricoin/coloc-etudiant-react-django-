import React from 'react';
import { Search, ShieldAlert, MessageSquareCode, Heart } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <div className="space-y-12 max-w-4xl mx-auto animate-fadeIn py-4">
      {/* Intro */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Nos Services</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Découvrez les fonctionnalités clés mises à votre disposition pour simplifier votre expérience de colocation.
        </p>
      </div>

      {/* Services List */}
      <div className="space-y-6">
        {/* Service 1 */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-start gap-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <Search size={24} />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-gray-800 text-xl">Recherche multicritère dynamique</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Filtrez instantanément les annonces selon vos contraintes : budget de loyer mensuel, surface habitable minimale, nombre de chambres, critères fumeur/non-fumeur, présence d'animaux domestiques, connexion Internet (Wifi) et stationnement.
            </p>
          </div>
        </div>

        {/* Service 2 */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-start gap-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <ShieldAlert size={24} />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-gray-800 text-xl">Système de demandes en temps réel</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Postulez directement pour rejoindre un logement qui vous plaît. Les propriétaires reçoivent une notification instantanée et peuvent examiner votre profil universitaire, puis valider ou refuser votre demande. Le nombre de chambres disponibles est alors mis à jour automatiquement.
            </p>
          </div>
        </div>

        {/* Service 3 */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-start gap-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <Heart size={24} />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-gray-800 text-xl">Favoris et Alertes</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Sauvegardez les annonces de colocation intéressantes pour les comparer plus tard. Suivez les étapes de votre candidature grâce aux alertes de notification personnalisées dans votre tableau de bord.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
