import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Annonce } from '../components/AnnonceCard';
import { MapPin, Ruler, Bed, Layers, Calendar, Check, X, Shield, Send, ArrowLeft, Image as ImageIcon } from 'lucide-react';

export const AnnonceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [annonce, setAnnonce] = useState<Annonce | null>(null);
  const [loading, setLoading] = useState(true);
  const [demandeSent, setDemandeSent] = useState(false);
  const [submittingDemande, setSubmittingDemande] = useState(false);
  const [activeImage, setActiveImage] = useState<string>('');

  const fetchAnnonce = async () => {
    try {
      const res = await api.get(`/api/annonces/${id}/`);
      setAnnonce(res.data);
      if (res.data.images && res.data.images.length > 0) {
        setActiveImage(res.data.images[0].image);
      }
    } catch (err) {
      console.error(err);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnonce();
  }, [id]);

  const handleSendDemande = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (window.confirm("Voulez-vous envoyer une demande de colocation au propriétaire ?")) {
      setSubmittingDemande(true);
      try {
        await api.post(`/api/envoyer_demande/${id}/`);
        setDemandeSent(true);
        alert("Votre demande a été envoyée avec succès !");
      } catch (err: any) {
        alert(err.response?.data?.detail || "Une erreur est survenue.");
      } finally {
        setSubmittingDemande(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!annonce) return null;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-sm text-gray-500 hover:text-indigo-600 font-semibold transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Retour aux annonces</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Details and Images */}
        <div className="lg:col-span-2 space-y-6">
          {/* Images Gallery */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-4 space-y-3">
            {annonce.images.length > 0 ? (
              <div className="space-y-3">
                {/* Main Large Image */}
                <div className="relative rounded-2xl overflow-hidden bg-gray-50 h-96 shadow-inner">
                  <img
                    src={activeImage || annonce.images[0].image}
                    alt={annonce.titre}
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                </div>
                {/* Thumbnails Row */}
                {annonce.images.length > 1 && (
                  <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-indigo-500">
                    {annonce.images.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => setActiveImage(img.image)}
                        className={`relative w-24 h-16 rounded-xl overflow-hidden bg-gray-50 border-2 transition-all flex-shrink-0 ${
                          (activeImage || annonce.images[0].image) === img.image ? 'border-indigo-600 ring-2 ring-indigo-600/20 scale-95' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.image}
                          alt="Thumbnail"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-80 bg-gray-50 rounded-2xl flex flex-col items-center justify-center text-gray-400">
                <ImageIcon size={48} className="mb-2" />
                <p>Aucune image disponible</p>
              </div>
            )}
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6">
            <div>
              <h1 className="text-3xl font-black text-gray-900 leading-tight">{annonce.titre}</h1>
              <p className="text-gray-500 flex items-center mt-2 text-sm">
                <MapPin size={16} className="text-indigo-500 mr-2 shrink-0" />
                {annonce.adresse}
              </p>
            </div>

            {/* Grid Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-500 shadow-sm">
                  <Ruler size={18} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Surface</span>
                  <span className="font-bold text-gray-800 text-sm">{annonce.surface} m²</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-500 shadow-sm">
                  <Bed size={18} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Chambres</span>
                  <span className="font-bold text-gray-800 text-sm">{annonce.chambre} dispo.</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-500 shadow-sm">
                  <Layers size={18} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Étage</span>
                  <span className="font-bold text-gray-800 text-sm">{annonce.etage}e</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-500 shadow-sm">
                  <Calendar size={18} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Dispo</span>
                  <span className="font-bold text-gray-800 text-sm">
                    {new Date(annonce.date_disponibilite).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-bold text-gray-800 text-lg">Description</h3>
              <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">{annonce.description}</p>
            </div>

            {/* Amenities Checklist */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h3 className="font-bold text-gray-800 text-lg">Équipements & Critères</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${annonce.parking ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {annonce.parking ? <Check size={12} /> : <X size={12} />}
                  </div>
                  <span className="text-gray-600">Parking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${annonce.wifi ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {annonce.wifi ? <Check size={12} /> : <X size={12} />}
                  </div>
                  <span className="text-gray-600">Wifi Inclus</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${annonce.animaux ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {annonce.animaux ? <Check size={12} /> : <X size={12} />}
                  </div>
                  <span className="text-gray-600">Animaux acceptés</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${annonce.fumeur ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {annonce.fumeur ? <Check size={12} /> : <X size={12} />}
                  </div>
                  <span className="text-gray-600">Fumeur autorisé</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Panel / Sidebar for Booking */}
        <div className="space-y-6">
          {/* Reservation Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6 sticky top-24">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider block">Tarif mensuel</span>
              <h2 className="text-4xl font-black text-gray-900">
                {annonce.prix} <span className="text-sm font-semibold text-gray-400">DH/mois</span>
              </h2>
            </div>

            <div className="border-t border-b border-gray-50 py-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Chambres dispo.</span>
                <span className="font-bold text-gray-800">{annonce.chambre} / {annonce.chambre_initiale}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Disponibilité</span>
                <span className={`font-semibold ${annonce.disponibilite ? 'text-green-600' : 'text-red-500'}`}>
                  {annonce.disponibilite ? 'Disponible immédiatement' : 'Réservée / Complète'}
                </span>
              </div>
            </div>

            {/* Demande Action */}
            {user?.id === annonce.user.id ? (
              <div className="bg-indigo-50 p-4 rounded-2xl text-center text-sm text-indigo-700 font-medium">
                Vous êtes le propriétaire de ce logement.
              </div>
            ) : (
              <button
                onClick={handleSendDemande}
                disabled={!annonce.disponibilite || demandeSent || submittingDemande}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow transition-colors flex justify-center items-center space-x-2 text-sm disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
              >
                {submittingDemande ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Demander à rejoindre la coloc</span>
                  </>
                )}
              </button>
            )}

            {/* Owner Details card */}
            <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Propriétaire</span>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
                  {annonce.user.username.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">{annonce.user.username}</h4>
                  <span className="text-xs text-gray-400">{annonce.user.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
