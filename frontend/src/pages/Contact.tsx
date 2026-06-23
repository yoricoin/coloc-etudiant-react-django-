import React, { useState } from 'react';
import api from '../api';
import { Send, Mail, User, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setSubmitting(true);
    try {
      await api.post('/api/contact/', {
        nom: name,
        email,
        message,
      });
      setStatusMsg({ type: 'success', text: "Votre message a bien été envoyé. Merci !" });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.detail || "Une erreur est survenue lors de l'envoi."
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-fadeIn py-4">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Contactez le Support</h1>
        <p className="text-gray-500 text-sm">
          Vous rencontrez un bug ou avez une question ? Notre équipe vous répondra dans les plus brefs délais.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6">
        {statusMsg && (
          <div className={`p-4 rounded-xl text-sm flex items-start space-x-2 border ${
            statusMsg.type === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
          }`}>
            {statusMsg.type === 'success' ? <CheckCircle size={18} className="mt-0.5" /> : <AlertCircle size={18} className="mt-0.5" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Votre nom</label>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Ex: Taha Alaoui"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <User className="absolute left-3 top-3 text-gray-400" size={16} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Votre adresse e-mail</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Ex: taha@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <Mail className="absolute left-3 top-3 text-gray-400" size={16} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Votre message</label>
            <div className="relative">
              <textarea
                required
                rows={5}
                placeholder="Rédigez votre demande d'aide ou remarque..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <MessageSquare className="absolute left-3 top-3.5 text-gray-400" size={16} />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow transition-colors flex justify-center items-center space-x-2 text-sm disabled:bg-indigo-400"
          >
            {submitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Send size={16} />
                <span>Envoyer le message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
