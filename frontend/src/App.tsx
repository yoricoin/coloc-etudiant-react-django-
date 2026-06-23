import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';

// Pages
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AnnonceDetail } from './pages/AnnonceDetail';
import { Profile } from './pages/Profile';
import { Favoris } from './pages/Favoris';
import { Notifications } from './pages/Notifications';
import { MesAnnonces } from './pages/MesAnnonces';
import { AnnonceFormPage } from './pages/AnnonceFormPage';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';

// Admin
import { AdminUsers } from './pages/AdminUsers';
import { AdminMessages } from './pages/AdminMessages';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Public routes */}
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="contact" element={<Contact />} />
            <Route path="annonces/:id" element={<AnnonceDetail />} />

            {/* Authenticated routes */}
            <Route
              path="profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="profile/password"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="mes-annonces"
              element={
                <ProtectedRoute>
                  <MesAnnonces />
                </ProtectedRoute>
              }
            />
            <Route
              path="annonces/nouvelle"
              element={
                <ProtectedRoute>
                  <AnnonceFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="annonces/modifier/:id"
              element={
                <ProtectedRoute>
                  <AnnonceFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="favoris"
              element={
                <ProtectedRoute>
                  <Favoris />
                </ProtectedRoute>
              }
            />
            <Route
              path="notifications"
              element={
                <ProtectedRoute>
                  <Notifications />
                </ProtectedRoute>
              }
            />

            {/* Admin only routes */}
            <Route
              path="admin/users"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/messages"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminMessages />
                </ProtectedRoute>
              }
            />

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
