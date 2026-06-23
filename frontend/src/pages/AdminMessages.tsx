import React, { useState, useEffect } from 'react';
import api from '../api';
import { Mail, Trash2, Calendar, User, MessageSquare } from 'lucide-react';

interface ContactMessage {
  id: number;
  nom: string;
  email: string;
  message: string;
  date_envoye: string;
  lu: boolean;
}

export const AdminMessages: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/api/admin/messages/');
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDeleteMessage = async (id: number) => {
    if (window.confirm("Supprimer ce message support ?")) {
      try {
        await api.delete(`/api/admin/messages/${id}/`);
        setMessages(messages.filter(m => m.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
      <div className="pb-4 border-b border-gray-150">
        <h1 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
          <Mail className="text-indigo-600" size={24} />
          <span>Messages de support</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Consultez et supprimez les demandes envoyées via le formulaire de contact par les internautes.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-32 bg-white border border-gray-100 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-3xl">
          <Mail className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-700">Aucun message de support</h3>
          <p className="text-gray-500 text-sm mt-1">Tous les tickets ont été résolus.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow relative flex justify-between items-start gap-4"
            >
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center">
                    <User size={13} className="mr-1" />
                    {msg.nom}
                  </span>
                  <span className="flex items-center">
                    <Mail size={13} className="mr-1" />
                    {msg.email}
                  </span>
                  <span className="flex items-center">
                    <Calendar size={13} className="mr-1" />
                    {new Date(msg.date_envoye).toLocaleString('fr-FR')}
                  </span>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/50 flex gap-2.5 items-start">
                  <MessageSquare size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm whitespace-pre-line leading-relaxed">{msg.message}</p>
                </div>
              </div>

              <button
                onClick={() => handleDeleteMessage(msg.id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors shrink-0"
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
