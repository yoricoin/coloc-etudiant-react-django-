import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Ruler, Bed, Clock, Trash2, Edit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export interface AnnonceImage {
  id: number;
  image: string;
}

export interface Annonce {
  id: number;
  user: {
    id: number;
    username: string;
    email: string;
    telephone: string;
  };
  titre: string;
  description: string;
  date_publication: string;
  prix: number;
  adresse: string;
  parking: boolean;
  animaux: boolean;
  fumeur: boolean;
  wifi: boolean;
  chambre: number;
  chambre_initiale: number;
  etage: number;
  date_disponibilite: string;
  latitude: number | null;
  longitude: number | null;
  disponibilite: boolean;
  surface: number;
  images: AnnonceImage[];
  is_favori: boolean;
}

interface AnnonceCardProps {
  annonce: Annonce;
  onFavoriToggle?: () => void;
  onDeleteSuccess?: () => void;
}

export const AnnonceCard: React.FC<AnnonceCardProps> = ({ annonce, onFavoriToggle, onDeleteSuccess }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleToggleFavori = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      await api.post('/api/favoris/', { annonce_id: annonce.id });
      if (onFavoriToggle) {
        onFavoriToggle();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette annonce ?")) {
      try {
        await api.delete(`/api/annonces/${annonce.id}/`);
        if (onDeleteSuccess) {
          onDeleteSuccess();
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const imageSrc = annonce.images.length > 0 ? annonce.images[0].image : '/placeholder-property.jpg';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full group relative">
      <Link to={`/annonces/${annonce.id}`} className="flex flex-col h-full">
        {/* Image portion */}
        <div className="relative h-48 w-full overflow-hidden bg-gray-100">
          <img
            src={imageSrc}
            alt={annonce.titre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80';
            }}
          />

          {/* Pricing badge */}
          {user?.role !== 'admin' && (
            <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-bold shadow text-white ${
              annonce.disponibilite ? 'bg-indigo-600' : 'bg-gray-500'
            }`}>
              {annonce.disponibilite ? `${annonce.prix} DH/mois` : 'Réservée'}
            </div>
          )}

          {/* User actions */}
          {isAuthenticated && user?.role === 'User' && (
            <button
              onClick={handleToggleFavori}
              className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-gray-500 hover:text-red-500 shadow-sm transition-colors"
              aria-label="Favoris"
            >
              <Heart
                size={16}
                className={annonce.is_favori ? 'fill-red-500 text-red-500' : 'text-gray-400'}
              />
            </button>
          )}

          {/* Owner or Admin controls */}
          {isAuthenticated && (user?.role === 'admin' || user?.id === annonce.user.id) && (
            <div className="absolute top-3 left-3 flex space-x-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate(`/annonces/modifier/${annonce.id}`);
                }}
                className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-blue-600 hover:bg-blue-50 shadow-sm transition-colors"
                title="Modifier"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={handleDelete}
                className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-red-600 hover:bg-red-50 shadow-sm transition-colors"
                title="Supprimer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Content portion */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-800 text-lg group-hover:text-indigo-600 transition-colors line-clamp-1">
              {annonce.titre}
            </h3>
            <p className="text-gray-500 text-sm mt-1 flex items-center">
              <span className="inline-block w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
              {annonce.adresse}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
            <div className="flex space-x-3">
              <span className="flex items-center">
                <Ruler size={13} className="mr-1 text-gray-400" />
                {annonce.surface} m²
              </span>
              <span className="flex items-center">
                <Bed size={13} className="mr-1 text-gray-400" />
                {annonce.chambre} ch.
              </span>
            </div>
            <span className="flex items-center text-gray-400">
              <Clock size={12} className="mr-1" />
              {new Date(annonce.date_disponibilite).toLocaleDateString('fr-FR', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};
