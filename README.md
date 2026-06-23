# LV Roommates - Plateforme de Colocation Étudiante 🏠🎓

**LV Roommates** est une application web moderne et responsive conçue pour simplifier la recherche de colocation pour les étudiants au Maroc. Elle permet la mise en relation directe entre étudiants cherchant des colocataires et propriétaires proposant des logements, le tout sans frais d'agence.

Le projet a été développé avec une architecture moderne associant un **Backend Django (API REST)** robuste et un **Frontend React (SPA)** fluide et réactif.

---

## 🚀 Fonctionnalités Clés

### 🎓 Pour les Étudiants & Propriétaires
* **Recherche & Filtrage dynamique** : Filtrage en temps réel des annonces par prix, surface, nombre de chambres, critères fumeur, animaux de compagnie, Wifi et parking.
* **Système de Demandes Interactif** : Les étudiants peuvent envoyer une demande pour rejoindre une colocation directement depuis la fiche de l'annonce.
* **Gestion des Annonces** : Publication, modification et suppression des annonces par les propriétaires, avec gestion de la galerie d'images (téléversement multiple et suppression photo par photo).
* **Notifications en Temps Réel** : Les propriétaires sont notifiés des nouvelles demandes et peuvent les accepter ou les refuser. Les étudiants reçoivent les réponses et les coordonnées de contact en retour.
* **Favoris** : Sauvegarde des annonces d'intérêt dans un espace personnel dédié.
* **Gestion du Profil** : Mise à jour des informations de contact, école, profession et changement de mot de passe sécurisé.

### 🛡️ Espace Administration
* **Gestion des Utilisateurs** : Visualisation, modification des rôles (Utilisateur, Modérateur, Admin) et suppression des comptes.
* **Messagerie Support** : Consultation et traitement des tickets envoyés via le formulaire de contact.

---

## 🛠️ Stack Technique

* **Backend** : Django, Django REST Framework (DRF), SQLite (Base de données locale).
* **Frontend** : React, Vite, TypeScript, React Router, Axios (Appels API), Tailwind CSS v4 (Aesthetics premium & Glassmorphism), Lucide React (Icônes).
* **Sécurité** : Protection CSRF Django intégrée avec Axios, permissions de routes au niveau React (gardes de routage).

---

## ⚙️ Démarrage en Développement

### Prérequis
* Python 3.x installé.
* Node.js & npm installés.

### 1. Démarrage du Backend (Django)
1. Ouvrez un terminal à la racine du projet.
2. Installez les dépendances Python :
   ```bash
   pip install django djangorestframework django-cors-headers django-widget-tweaks
   ```
3. Exécutez les migrations pour initialiser la base de données propre :
   ```bash
   python manage.py migrate
   ```
4. Lancez le serveur de développement :
   ```bash
   python manage.py runserver
   ```
   Le serveur API tourne sur `http://127.0.0.1:8000/`.

### 2. Démarrage du Frontend (React)
1. Ouvrez un second terminal dans le dossier `/frontend` :
   ```bash
   cd frontend
   ```
2. Installez les packages Node.js :
   ```bash
   npm install
   ```
3. Lancez le serveur de développement Vite :
   ```bash
   npm run dev
   ```
   L'application est disponible sur **`http://localhost:5173/`**.

---

## 📂 Structure du Projet

```text
├── coloc/                  # Application Django principale (Modèles, Serializers, API Vues)
├── nom_du_projet/          # Configuration générale Django (Settings, URLs racine)
├── templates/              # Templates HTML (fallbacks d'origine)
├── media/                  # Fichiers médias téléversés (exclus du Git)
├── static/                 # Fichiers statiques Django
├── frontend/               # Application Frontend React (Vite + TypeScript)
│   ├── src/
│   │   ├── components/     # Composants réutilisables (Navbar, Sidebar, AnnonceCard)
│   │   ├── context/        # Contexte global (AuthContext)
│   │   ├── pages/          # Pages de l'application (Home, Profile, AnnonceDetail, Admin)
│   │   ├── App.tsx         # Routage principal
│   │   └── api.ts          # Client Axios configuré avec CSRF
│   └── package.json
└── README.md
```

---

## 📄 Licence
Ce projet est développé à des fins académiques et pratiques. Les données personnelles réelles ont été purgées de la base de données pour respecter la confidentialité avant la mise en ligne sur GitHub.
