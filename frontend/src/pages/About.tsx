import React from 'react';
import { ShieldCheck, HeartHandshake, Compass } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="space-y-12 max-w-4xl mx-auto animate-fadeIn py-4">
      {/* Intro */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">À propos de LV Roommates</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Nous connectons les étudiants et les propriétaires au Maroc pour créer des expériences de colocation harmonieuses, sécurisées et accessibles.
        </p>
      </div>

      {/* Stats/Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Compass size={24} />
          </div>
          <h3 className="font-bold text-gray-800 text-lg">Notre Mission</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Simplifier la recherche de logement étudiant en réduisant les coûts de courtage et en favorisant les relations directes de confiance.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-bold text-gray-800 text-lg">Sécurité</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Nous veillons à ce que les annonces et les profils soient vérifiés afin d'assurer un environnement serein pour tous.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <HeartHandshake size={24} />
          </div>
          <h3 className="font-bold text-gray-800 text-lg">Entraide</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Faciliter l'intégration des étudiants dans de nouvelles villes grâce à une communauté de colocation dynamique.
          </p>
        </div>
      </div>

      {/* Detailed text block */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Qui sommes-nous ?</h2>
        <p className="text-gray-600 leading-relaxed text-sm">
          LV Roommates est né du constat des difficultés rencontrées par les étudiants universitaires au Maroc pour trouver un logement abordable et sécurisé lors de leur arrivée dans de grandes villes comme Rabat, Casablanca, Marrakech ou Tanger.
        </p>
        <p className="text-gray-600 leading-relaxed text-sm">
          Notre plateforme permet aux propriétaires de louer facilement des chambres individuelles au sein d'appartements spacieux, et aux étudiants de postuler en toute transparence pour rejoindre des colocations existantes. Grâce à notre système intégré de notifications et de demandes, propriétaires et locataires peuvent convenir d'un logement en quelques clics.
        </p>
      </div>
    </div>
  );
};
