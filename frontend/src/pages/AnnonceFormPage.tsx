import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { ArrowLeft, Save, Plus, Trash, Image as ImageIcon } from 'lucide-react';

export const AnnonceFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  // Form Fields State
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [prix, setPrix] = useState('');
  const [adresse, setAdresse] = useState('');
  const [surface, setSurface] = useState('');
  const [chambre, setChambre] = useState('1');
  const [etage, setEtage] = useState('1');
  const [dateDisponibilite, setDateDisponibilite] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  // Checkboxes
  const [parking, setParking] = useState(false);
  const [animaux, setAnimaux] = useState(false);
  const [fumeur, setFumeur] = useState(false);
  const [wifi, setWifi] = useState(false);

  // Images state
  const [selectedImages, setSelectedImages] = useState<FileList | null>(null);
  const [existingImages, setExistingImages] = useState<{ id: number; image: string }[]>([]);
  const [imagesToDelete, setImagesToDelete] = useState<number[]>([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchAnnonce = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/api/annonces/${id}/`);
          const data = res.data;
          setTitre(data.titre);
          setDescription(data.description);
          setPrix(data.prix.toString());
          setAdresse(data.adresse);
          setSurface(data.surface.toString());
          setChambre(data.chambre.toString());
          setEtage(data.etage.toString());
          setDateDisponibilite(data.date_disponibilite);
          setLatitude(data.latitude ? data.latitude.toString() : '');
          setLongitude(data.longitude ? data.longitude.toString() : '');
          setParking(data.parking);
          setAnimaux(data.animaux);
          setFumeur(data.fumeur);
          setWifi(data.wifi);
          setExistingImages(data.images);
        } catch (err) {
          console.error(err);
          navigate('/mes-annonces');
        } finally {
          setLoading(false);
        }
      };
      fetchAnnonce();
    } else {
      // Set default date to today
      const today = new Date().toISOString().split('T')[0];
      setDateDisponibilite(today);
    }
  }, [id, isEditMode]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedImages(e.target.files);
    }
  };

  const handleMarkForDeletion = (imgId: number) => {
    if (imagesToDelete.includes(imgId)) {
      setImagesToDelete(imagesToDelete.filter(i => i !== imgId));
    } else {
      setImagesToDelete([...imagesToDelete, imgId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    formData.append('titre', titre);
    formData.append('description', description);
    formData.append('prix', prix);
    formData.append('adresse', adresse);
    formData.append('surface', surface);
    formData.append('chambre', chambre);
    formData.append('etage', etage);
    formData.append('date_disponibilite', dateDisponibilite);
    if (latitude) formData.append('latitude', latitude);
    if (longitude) formData.append('longitude', longitude);
    formData.append('parking', parking.toString());
    formData.append('animaux', animaux.toString());
    formData.append('fumeur', fumeur.toString());
    formData.append('wifi', wifi.toString());

    // Selected images
    if (selectedImages) {
      for (let i = 0; i < selectedImages.length; i++) {
        formData.append('images', selectedImages[i]);
      }
    }

    try {
      if (isEditMode) {
        // Handle images to delete
        imagesToDelete.forEach(imgId => {
          formData.append('delete_images', imgId.toString());
        });
        await api.put(`/api/annonces/${id}/`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        alert('Annonce modifiée avec succès !');
      } else {
        await api.post('/api/annonces/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        alert('Annonce créée avec succès !');
      }
      navigate('/mes-annonces');
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.detail || "Une erreur s'est produite lors de l'enregistrement.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto animate-fadeIn">
      {/* Back link */}
      <div>
        <button
          onClick={() => navigate('/mes-annonces')}
          className="flex items-center space-x-2 text-sm text-gray-500 hover:text-indigo-600 font-semibold transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Retour à mes annonces</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-black text-gray-800">
            {isEditMode ? 'Modifier mon annonce' : 'Publier une nouvelle annonce'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Renseignez les détails du logement pour attirer vos colocataires idéaux.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Titre */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Titre de l'annonce*</label>
              <input
                type="text"
                required
                placeholder="Ex: Studio moderne meublé à l'Agdal"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description complète*</label>
              <textarea
                required
                rows={4}
                placeholder="Décrivez l'ambiance, les colocataires recherchés, les charges incluses..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Prix */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Prix mensuel (DH)*</label>
              <input
                type="number"
                required
                placeholder="Ex: 4500"
                value={prix}
                onChange={(e) => setPrix(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Surface */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Surface (m²)*</label>
              <input
                type="number"
                required
                placeholder="Ex: 85"
                value={surface}
                onChange={(e) => setSurface(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Adresse */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Adresse / Quartier*</label>
              <input
                type="text"
                required
                placeholder="Ex: Rue d'Italie, Rabat Agdal"
                value={adresse}
                onChange={(e) => setAdresse(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Chambres */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Nombre de chambres dispo.*</label>
              <input
                type="number"
                required
                min="1"
                value={chambre}
                onChange={(e) => setChambre(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Etage */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Étage</label>
              <input
                type="number"
                required
                min="0"
                value={etage}
                onChange={(e) => setEtage(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Date Disponibilite */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Date de disponibilité*</label>
              <input
                type="date"
                required
                value={dateDisponibilite}
                onChange={(e) => setDateDisponibilite(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Empty for spacing or optional coords */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase mb-2">Latitude (opt.)</label>
                <input
                  type="number"
                  step="any"
                  placeholder="Ex: 34.012"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase mb-2">Longitude (opt.)</label>
                <input
                  type="number"
                  step="any"
                  placeholder="Ex: -6.832"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Critères additionnels</h3>
            <div className="flex flex-wrap gap-6 text-sm text-gray-700">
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
                <span>Animaux acceptés</span>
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
          </div>

          {/* Images Upload */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
              <ImageIcon size={14} className="mr-1" /> Photos du logement
            </h3>
            
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 file:cursor-pointer cursor-pointer"
            />

            {/* List of existing images for delete on edit mode */}
            {isEditMode && existingImages.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-400">Photos enregistrées (cochez pour supprimer) :</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {existingImages.map((img) => (
                    <div
                      key={img.id}
                      onClick={() => handleMarkForDeletion(img.id)}
                      className={`relative aspect-video rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                        imagesToDelete.includes(img.id) ? 'border-red-500 opacity-60' : 'border-transparent'
                      }`}
                    >
                      <img src={img.image} className="w-full h-full object-cover" />
                      {imagesToDelete.includes(img.id) && (
                        <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center text-white">
                          <Trash size={20} className="drop-shadow" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow transition-colors flex justify-center items-center space-x-2 text-sm disabled:bg-indigo-400"
          >
            {submitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Save size={16} />
                <span>{isEditMode ? 'Enregistrer les modifications' : 'Créer l\'annonce'}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
