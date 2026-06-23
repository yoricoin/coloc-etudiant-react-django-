import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { User, Key, Save, AlertCircle, CheckCircle } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  
  // Profile state
  const [firstName, setFirstName] = useState(user?.first_name || '');
  const [lastName, setLastName] = useState(user?.last_name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [ville, setVille] = useState(user?.ville || '');
  const [profession, setProfession] = useState(user?.profession || '');
  const [telephone, setTelephone] = useState(user?.telephone || '');
  const [ecole, setEcoele] = useState(user?.ecole || '');
  const [statut, setStatut] = useState(user?.statut || 'Etudiant');
  
  // Password change state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Messages
  const [profileMessage, setProfileMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [submittingProfile, setSubmittingProfile] = useState(false);
  const [submittingPassword, setSubmittingPassword] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage(null);
    setSubmittingProfile(true);
    try {
      await updateProfile({
        first_name: firstName,
        last_name: lastName,
        email,
        ville,
        profession,
        telephone,
        ecole,
        statut,
      });
      setProfileMessage({ type: 'success', text: 'Votre profil a été mis à jour avec succès !' });
    } catch (err: any) {
      setProfileMessage({ 
        type: 'error', 
        text: err.response?.data?.detail || "Erreur lors de la mise à jour." 
      });
    } finally {
      setSubmittingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage(null);
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Les nouveaux mots de passe ne correspondent pas.' });
      return;
    }
    setSubmittingPassword(true);
    try {
      await api.post('/api/profile/change-password/', {
        old_password: oldPassword,
        new_password: newPassword,
      });
      setPasswordMessage({ type: 'success', text: 'Votre mot de passe a été modifié avec succès !' });
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPasswordMessage({
        type: 'error',
        text: err.response?.data?.detail || "Ancien mot de passe incorrect."
      });
    } finally {
      setSubmittingPassword(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      <div className="pb-4 border-b border-gray-150">
        <h1 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
          <User className="text-indigo-600" size={24} />
          <span>Paramètres du profil</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Gérez vos informations de compte et modifiez vos identifiants.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Card: Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm h-fit space-y-4">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-indigo-50 border-2 border-indigo-200 flex items-center justify-center font-black text-indigo-700 text-3xl">
              {user?.username.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{user?.username}</h2>
              <span className="text-xs bg-indigo-50 text-indigo-600 font-bold px-3 py-1 rounded-full uppercase tracking-wider mt-1.5 inline-block">
                {user?.role}
              </span>
            </div>
          </div>
          <div className="border-t border-gray-50 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Statut</span>
              <span className="font-semibold text-gray-700">{user?.statut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Email</span>
              <span className="font-semibold text-gray-700 truncate max-w-[150px]" title={user?.email}>
                {user?.email || 'Non renseigné'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Inscrit le</span>
              <span className="font-semibold text-gray-700">
                {user?.date_joined ? new Date(user.date_joined).toLocaleDateString('fr-FR') : 'Inconnu'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Tab: Form */}
        <div className="md:col-span-2 space-y-8">
          {/* Profile details form */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-800 text-lg flex items-center space-x-2">
              <User size={18} className="text-indigo-500" />
              <span>Informations personnelles</span>
            </h3>

            {profileMessage && (
              <div className={`p-4 rounded-xl text-sm flex items-start space-x-2 border ${
                profileMessage.type === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
              }`}>
                {profileMessage.type === 'success' ? <CheckCircle size={18} className="mt-0.5" /> : <AlertCircle size={18} className="mt-0.5" />}
                <span>{profileMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Prénom</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Nom</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Téléphone</label>
                  <input
                    type="text"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Ville</label>
                  <input
                    type="text"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">École / Université</label>
                  <input
                    type="text"
                    value={ecole}
                    onChange={(e) => setEcoele(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Profession</label>
                  <input
                    type="text"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={submittingProfile}
                className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-sm shadow-sm flex items-center space-x-1.5 disabled:bg-indigo-400"
              >
                <Save size={16} />
                <span>Enregistrer les modifications</span>
              </button>
            </form>
          </div>

          {/* Password change form */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-800 text-lg flex items-center space-x-2">
              <Key size={18} className="text-indigo-500" />
              <span>Changer de mot de passe</span>
            </h3>

            {passwordMessage && (
              <div className={`p-4 rounded-xl text-sm flex items-start space-x-2 border ${
                passwordMessage.type === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
              }`}>
                {passwordMessage.type === 'success' ? <CheckCircle size={18} className="mt-0.5" /> : <AlertCircle size={18} className="mt-0.5" />}
                <span>{passwordMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Ancien mot de passe</label>
                  <input
                    type="password"
                    required
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Nouveau mot de passe</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Confirmer le nouveau mot de passe</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                </div>
              </div>
              <button
                type="submit"
                disabled={submittingPassword}
                className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-sm shadow-sm flex items-center space-x-1.5 disabled:bg-indigo-400"
              >
                <Key size={16} />
                <span>Modifier le mot de passe</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
