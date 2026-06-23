import React, { useState, useEffect } from 'react';
import api from '../api';
import { Bell, Trash2, CheckCircle, XCircle, Check, X, AlertCircle } from 'lucide-react';

interface Notification {
  id: number;
  message: string;
  date: string;
  lu: boolean;
  demande: number | null;
  demande_detail: {
    id: number;
    statut: 'en_attente' | 'acceptee' | 'refusee';
    demandeur: {
      username: string;
      email: string;
      telephone: string;
    };
    annonce_detail: {
      titre: string;
      prix: number;
    };
  } | null;
}

export const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/api/notifications/');
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Mark as read when entering notifications tab
    api.post('/api/notifications/').catch(console.error);
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/api/notifications/${id}/`);
      setNotifications(notifications.filter(n => n.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAll = async () => {
    if (window.confirm("Voulez-vous supprimer toutes vos notifications ?")) {
      try {
        await api.delete('/api/notifications/');
        setNotifications([]);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleProcessDemande = async (demandeId: number, action: 'accepter' | 'refuser') => {
    try {
      await api.post(`/api/traiter_demande/${demandeId}/`, { action });
      alert(`Demande ${action === 'accepter' ? 'acceptée' : 'refusée'} avec succès !`);
      fetchNotifications();
    } catch (err: any) {
      alert(err.response?.data?.detail || "Une erreur s'est produite.");
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto animate-fadeIn">
      <div className="flex justify-between items-center pb-4 border-b border-gray-150">
        <div>
          <h1 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
            <Bell className="text-indigo-600" size={24} />
            <span>Notifications</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez vos demandes de colocation reçues et l'historique de vos alertes.
          </p>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={handleDeleteAll}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-100 hover:bg-red-50 hover:text-red-600 rounded-lg text-xs font-semibold text-gray-600 transition-colors"
          >
            <Trash2 size={14} />
            <span>Tout supprimer</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-white border border-gray-100 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-3xl">
          <Bell className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-700">Aucune notification</h3>
          <p className="text-gray-500 text-sm mt-1">Vous n'avez pas reçu d'alerte pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                !notif.lu ? 'border-l-4 border-l-indigo-600' : ''
              }`}
            >
              <div className="flex-1 space-y-2">
                <span className="text-xs font-semibold text-gray-400">
                  {new Date(notif.date).toLocaleString('fr-FR')}
                </span>
                <p className="text-gray-700 text-sm font-medium whitespace-pre-line">{notif.message}</p>

                {/* Handle roommate request inline controls */}
                {notif.demande_detail && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-xl space-y-3 border border-gray-100 max-w-xl">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">
                          Demande de {notif.demande_detail.demandeur.username}
                        </h4>
                        <p className="text-xs text-gray-500">
                          Logement : {notif.demande_detail.annonce_detail.titre}
                        </p>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        notif.demande_detail.statut === 'en_attente' ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' :
                        notif.demande_detail.statut === 'acceptee' ? 'bg-green-50 text-green-700 border border-green-100' :
                        'bg-red-50 text-red-700 border border-red-100'
                      }`}>
                        {notif.demande_detail.statut === 'en_attente' ? 'En attente' :
                         notif.demande_detail.statut === 'acceptee' ? 'Acceptée' : 'Refusée'}
                      </span>
                    </div>

                    {notif.demande_detail.statut === 'en_attente' && (
                      <div className="flex space-x-2 pt-2">
                        <button
                          onClick={() => handleProcessDemande(notif.demande_detail!.id, 'accepter')}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold shadow-sm transition-colors"
                        >
                          <Check size={14} />
                          <span>Accepter</span>
                        </button>
                        <button
                          onClick={() => handleProcessDemande(notif.demande_detail!.id, 'refuser')}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold transition-colors"
                        >
                          <X size={14} />
                          <span>Refuser</span>
                        </button>
                      </div>
                    )}

                    {notif.demande_detail.statut === 'acceptee' && (
                      <div className="text-xs text-gray-500 bg-white p-2 rounded border border-gray-100 space-y-1">
                        <span className="font-semibold text-gray-700 block">Coordonnées du demandeur :</span>
                        <span>📧 Email : {notif.demande_detail.demandeur.email}</span>
                        <br />
                        <span>📞 Tel : {notif.demande_detail.demandeur.telephone || 'Non renseigné'}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleDelete(notif.id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors self-end md:self-center"
                title="Supprimer"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
