import React, { useState, useEffect } from 'react';
import api from '../api';
import { Annonce, AnnonceCard } from '../components/AnnonceCard';
import { Heart } from 'lucide-react';

export const Favoris: React.FC = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavoris = async () => {
    try {
      const res = await api.get('/api/favoris/');
      setAnnonces(res.data);
    } catch (err) {
      console.error("Error fetching favorites:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavoris();
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="pb-4 border-b border-gray-150">
        <h1 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
          <Heart className="text-red-500 fill-red-500" size={24} />
          <span>Mes favoris</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Retrouvez les annonces que vous avez sauvegardées pour plus tard.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 space-y-4 animate-pulse">
              <div className="h-44 bg-gray-200 rounded-xl w-full"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : annonces.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-3xl">
          <Heart className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-700">Aucun favori pour le moment</h3>
          <p className="text-gray-500 text-sm mt-1">
            Cliquez sur le coeur sur les fiches d'annonces de la page d'accueil pour les ajouter ici.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {annonces.map((annonce) => (
            <AnnonceCard
              key={annonce.id}
              annonce={annonce}
              onFavoriToggle={fetchFavoris}
            />
          ))}
        </div>
      )}
    </div>
  );
};
