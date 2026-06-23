import React, { useState, useEffect } from 'react';
import api from '../api';
import { Annonce, AnnonceCard } from '../components/AnnonceCard';
import { ClipboardList, PlusCircle, Calendar, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MesAnnonces: React.FC = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMesAnnonces = async () => {
    try {
      const res = await api.get('/api/mesannonces/');
      setAnnonces(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMesAnnonces();
  }, []);

  const handleRendreDisponible = async (annonceId: number, mode: 'une' | 'toutes') => {
    try {
      await api.post(`/api/annonces/${annonceId}/rendre-disponible/`, { mode });
      alert("Disponibilité mise à jour !");
      fetchMesAnnonces();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center pb-4 border-b border-gray-150">
        <div>
          <h1 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
            <ClipboardList className="text-indigo-600" size={24} />
            <span>Mes annonces</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez vos annonces publiées et modifiez leur disponibilité.
          </p>
        </div>
        <Link
          to="/annonces/nouvelle"
          className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors"
        >
          <PlusCircle size={16} />
          <span>Créer une annonce</span>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(3)].map((_, i) => (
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
          <ClipboardList className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-700">Vous n'avez publié aucune annonce</h3>
          <p className="text-gray-500 text-sm mt-1">
            Proposez une chambre ou un logement en colocation dès maintenant !
          </p>
          <Link
            to="/annonces/nouvelle"
            className="mt-4 inline-block px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow transition-colors"
          >
            Publier mon premier logement
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {annonces.map((annonce) => (
            <div key={annonce.id} className="flex flex-col space-y-3">
              <div className="flex-1">
                <AnnonceCard
                  annonce={annonce}
                  onDeleteSuccess={fetchMesAnnonces}
                />
              </div>
              <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex flex-col space-y-2 text-xs">
                <span className="font-semibold text-gray-600 text-center">Gérer la disponibilité :</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleRendreDisponible(annonce.id, 'une')}
                    className="flex-1 py-1.5 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200 text-gray-700 rounded-lg font-bold transition-all text-center"
                  >
                    1 chambre dispo.
                  </button>
                  <button
                    onClick={() => handleRendreDisponible(annonce.id, 'toutes')}
                    className="flex-1 py-1.5 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200 text-gray-700 rounded-lg font-bold transition-all text-center"
                  >
                    Toutes disponibles
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
