import React, { useState, useEffect } from 'react';
import api from '../api';
import { User, Shield, Trash2, Check } from 'lucide-react';

interface CustomUser {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  ville: string;
  role: 'User' | 'admin' | 'moderateur';
  statut: 'Etudiant' | 'Proprietaire';
}

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<CustomUser[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/api/admin/users/');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChangeRole = async (userId: number, newRole: string) => {
    try {
      await api.put(`/api/admin/users/${userId}/`, { role: newRole });
      alert("Rôle mis à jour avec succès !");
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur définitivement ?")) {
      try {
        await api.delete(`/api/admin/users/${userId}/`);
        alert("Utilisateur supprimé !");
        setUsers(users.filter(u => u.id !== userId));
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="pb-4 border-b border-gray-150">
        <h1 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
          <Shield className="text-indigo-600" size={24} />
          <span>Gestion des utilisateurs</span>
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Modifiez les rôles (administrateur, modérateur, utilisateur) et gérez les comptes inscrits.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-white border border-gray-100 rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-3xl">
          <User className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-gray-700">Aucun autre utilisateur</h3>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                  <th className="px-6 py-4">Nom d'utilisateur</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Ville / Statut</th>
                  <th className="px-6 py-4">Rôle</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800">{u.username}</td>
                    <td className="px-6 py-4 text-gray-500">{u.email || '-'}</td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700 font-medium">{u.ville || '-'}</span>
                      <span className="block text-xs text-gray-400">{u.statut}</span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleChangeRole(u.id, e.target.value)}
                        className="bg-gray-50 border border-gray-200 text-gray-700 rounded py-1 px-2.5 text-xs focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="User">Utilisateur</option>
                        <option value="moderateur">Modérateur</option>
                        <option value="admin">Administrateur</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors inline-flex"
                        title="Supprimer définitivement"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
