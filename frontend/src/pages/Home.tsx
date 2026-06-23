import React, { useState, useEffect } from 'react';
import api from '../api';
import { Annonce, AnnonceCard } from '../components/AnnonceCard';
import { Search, Filter, RotateCcw, Home as HomeIcon } from 'lucide-react';

export const Home: React.FC = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Search & Filters State
  const [search, setSearch] = useState('');
  const [prixMin, setPrixMin] = useState('');
  const [prixMax, setPrixMax] = useState('');
  const [surfaceMin, setSurfaceMin] = useState('');
  const [chambres, setChambres] = useState('');
  const [sort, setSort] = useState('default');

  // Boolean toggles (optional filters)
  const [parking, setParking] = useState(false);
  const [animaux, setAnimaux] = useState(false);
  const [fumeur, setFumeur] = useState(false);
  const [wifi, setWifi] = useState(false);

  const fetchAnnonces = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (search) params.search = search;
      if (prixMin) params.prix_min = prixMin;
      if (prixMax) params.prix_max = prixMax;
      if (surfaceMin) params.surface_min = surfaceMin;
      if (chambres) params.chambre = chambres;
      if (parking) params.parking = 'true';
      if (animaux) params.animaux = 'true';
      if (fumeur) params.fumeur = 'true';
      if (wifi) params.wifi = 'true';
      if (sort !== 'default') params.sort = sort;

      const res = await api.get('/api/annonces/', { params });
      setAnnonces(res.data);
    } catch (err) {
      console.error("Error fetching ads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch ads when search, sort, or simple filters change
    const delayDebounce = setTimeout(() => {
      fetchAnnonces();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [search, sort]);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAnnonces();
  };

  const handleResetFilters = () => {
    setSearch('');
    setPrixMin('');
    setPrixMax('');
    setSurfaceMin('');
    setChambres('');
    setParking(false);
    setAnimaux(false);
    setFumeur(false);
    setWifi(false);
    setSort('default');
    // Fetch directly
    setTimeout(() => {
      fetchAnnonces();
    }, 50);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white p-8 md:p-12 shadow-md">
        <div className="max-w-2xl relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            Trouvez la colocation de vos rêves
          </h1>
          <p className="text-indigo-100 text-base md:text-lg">
            Explorez des chambres disponibles et connectez-vous avec des colocataires idéaux partout au Maroc.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none hidden md:block">
          <HomeIcon size={300} className="text-white h-full w-full object-contain" />
        </div>
      </div>

      {/* Filters and Search panel */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <form onSubmit={handleApplyFilters} className="space-y-4">
          {/* Main search input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher une annonce par titre, ville, adresse..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
            />
            <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
          </div>

          {/* Advanced inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Prix max (DH)
              </label>
              <input
                type="number"
                placeholder="Max"
                value={prixMax}
                onChange={(e) => setPrixMax(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Surface min (m²)
              </label>
              <input
                type="number"
                placeholder="Min"
                value={surfaceMin}
                onChange={(e) => setSurfaceMin(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Chambres
              </label>
              <select
                value={chambres}
                onChange={(e) => setChambres(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              >
                <option value="">Toutes</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4+</option>
              </select>
            </div>

            <div className="flex items-end space-x-2">
              <button
                type="submit"
                className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors flex justify-center items-center space-x-1.5"
              >
                <Filter size={15} />
                <span>Filtrer</span>
              </button>
              <button
                type="button"
                onClick={handleResetFilters}
                className="py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold rounded-lg transition-colors"
                title="Réinitialiser"
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          {/* Inline filters */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-gray-600 border-t border-gray-50">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={parking}
                onChange={(e) => setParking(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Parking</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={animaux}
                onChange={(e) => setAnimaux(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Animaux autorisés</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={fumeur}
                onChange={(e) => setFumeur(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Fumeur autorisé</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={wifi}
                onChange={(e) => setWifi(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Wifi inclus</span>
            </label>
          </div>
        </form>
      </div>

      {/* Sorting bar & Count */}
      <div className="flex justify-between items-center pb-2 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">
          {annonces.length} annonce{annonces.length > 1 ? 's' : ''} disponible{annonces.length > 1 ? 's' : ''}
        </h2>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="appearance-none bg-white border border-gray-200 text-gray-700 py-1.5 px-4 pr-8 rounded-lg text-sm leading-tight focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="default">Trier par</option>
            <option value="prix_asc">Prix croissant</option>
            <option value="prix_desc">Prix décroissant</option>
            <option value="date_desc">Date récente</option>
            <option value="date_asc">Date ancienne</option>
            <option value="surface_desc">Surface (grande)</option>
            <option value="surface_asc">Surface (petite)</option>
          </select>
        </div>
      </div>

      {/* Listings list */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 space-y-4 animate-pulse">
              <div className="h-44 bg-gray-200 rounded-xl w-full"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-1/4 pt-2"></div>
            </div>
          ))}
        </div>
      ) : annonces.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-2xl">
          <HomeIcon className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-700">Aucune annonce trouvée</h3>
          <p className="text-gray-500 text-sm mt-1">
            Modifiez vos filtres ou effectuez une autre recherche.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {annonces.map((annonce) => (
            <AnnonceCard
              key={annonce.id}
              annonce={annonce}
              onFavoriToggle={fetchAnnonces}
              onDeleteSuccess={fetchAnnonces}
            />
          ))}
        </div>
      )}
    </div>
  );
};
