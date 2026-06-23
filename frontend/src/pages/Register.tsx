import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Lock, Mail, Phone, School, MapPin, Briefcase, Calendar, AlertCircle } from 'lucide-react';

export const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [ville, setVille] = useState('');
  const [profession, setProfession] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [telephone, setTelephone] = useState('');
  const [ecole, setEcoele] = useState('');
  const [statut, setStatut] = useState<'Etudiant' | 'Proprietaire'>('Etudiant');

  const [errors, setErrors] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(null);
    setSubmitting(true);
    try {
      await register({
        username,
        password,
        first_name: firstName,
        last_name: lastName,
        email,
        ville,
        profession,
        date_naissance: dateNaissance || null,
        telephone,
        ecole,
        statut,
      });
      alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      navigate('/login');
    } catch (err: any) {
      if (err.response?.data) {
        setErrors(err.response.data);
      } else {
        setErrors({ detail: "Une erreur est survenue. Veuillez vérifier vos données." });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-8 md:p-10 space-y-8 animate-fadeIn">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <UserPlus size={26} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Inscription</h2>
          <p className="text-sm text-gray-500">
            Rejoignez la communauté LV Roommates et trouvez votre colocation.
          </p>
        </div>

        {errors?.detail && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm flex items-start space-x-2 border border-red-100">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{errors.detail}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Nom d'utilisateur*
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Ex: yoricoin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <User className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
              {errors?.username && <p className="text-xs text-red-500 mt-1">{errors.username[0]}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Mot de passe*
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <Lock className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
              {errors?.password && <p className="text-xs text-red-500 mt-1">{errors.password[0]}</p>}
            </div>

            {/* First Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Prénom
              </label>
              <input
                type="text"
                placeholder="Ex: Taha"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Nom
              </label>
              <input
                type="text"
                placeholder="Ex: Alaoui"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Adresse e-mail*
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Ex: contact@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <Mail className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
              {errors?.email && <p className="text-xs text-red-500 mt-1">{errors.email[0]}</p>}
            </div>

            {/* Telephone */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Téléphone
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: +212682660197"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <Phone className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
              {errors?.telephone && <p className="text-xs text-red-500 mt-1">{errors.telephone[0]}</p>}
            </div>

            {/* Statut */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Je suis*
              </label>
              <select
                value={statut}
                onChange={(e) => setStatut(e.target.value as any)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
              >
                <option value="Etudiant">Étudiant (Cherche coloc ou publie)</option>
                <option value="Proprietaire">Propriétaire (Propose un logement)</option>
              </select>
            </div>

            {/* Date Naissance */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Date de naissance
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={dateNaissance}
                  onChange={(e) => setDateNaissance(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <Calendar className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            {/* Ville */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Ville
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Harhoura"
                  value={ville}
                  onChange={(e) => setVille(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            {/* Ecole / Université */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                École / Université
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: ENSIAS"
                  value={ecole}
                  onChange={(e) => setEcoele(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <School className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            {/* Profession */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Profession
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Développeur, Stagiaire..."
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                />
                <Briefcase className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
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
              <span>S'inscrire</span>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-gray-50">
          <p className="text-sm text-gray-500">
            Déjà inscrit ?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
