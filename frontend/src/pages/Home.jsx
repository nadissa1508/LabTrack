import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminPasswordModal from '../components/AdminPasswordModal';

const Home = () => {
  const navigate = useNavigate();
  const { selectProfile } = useAuth();
  const [showAdminModal, setShowAdminModal] = useState(false);

  const handleProfileSelect = (profile) => {
    if (profile === 'admin') {
      setShowAdminModal(true);
    } else {
      selectProfile(profile);
      navigateToProfile(profile);
    }
  };

  const handleAdminSuccess = () => {
    setShowAdminModal(false);
    selectProfile('admin');
    navigateToProfile('admin');
  };

  const navigateToProfile = (profile) => {
    const routes = {
      colaborador: '/colaborador',
      estudiante: '/estudiante',
      visitante: '/visitante',
      admin: '/admin',
    };
    navigate(routes[profile]);
  };

  const profiles = [
    {
      id: 'colaborador',
      name: 'Colaborador',
      icon: '👨‍🔬',
      description: 'Registra tu entrada y salida',
      color: 'bg-teal-100',
      borderColor: 'border-teal-500',
    },
    {
      id: 'estudiante',
      name: 'Estudiante',
      icon: '🔬',
      description: 'Registra tu participación en proyectos',
      color: 'bg-gray-100',
      borderColor: 'border-gray-300',
    },
    {
      id: 'visitante',
      name: 'Visitante',
      icon: '👤',
      description: 'Registro de visitantes',
      color: 'bg-gray-100',
      borderColor: 'border-gray-300',
    },
    {
      id: 'admin',
      name: 'Administrador',
      icon: '⚙️',
      description: 'Gestión del sistema',
      color: 'bg-teal-100',
      borderColor: 'border-teal-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-teal-900 mb-2">
            LabTrack
          </h1>
          <p className="text-teal-700 text-lg">
            Sistema de Tracking de Asistencia y Productividad
          </p>
        </div>

        {/* Profile Selection */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-teal-900 mb-2">Hola,</h2>
          <p className="text-teal-700">Selecciona tu perfil</p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              onClick={() => handleProfileSelect(profile.id)}
              className={`p-8 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg hover:scale-105 ${profile.color} ${profile.borderColor}`}
            >
              <div className="text-5xl mb-4">{profile.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {profile.name}
              </h3>
              <p className="text-gray-600 text-sm">{profile.description}</p>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-teal-700">
          <p>© 2026 LabTrack - Laboratorio</p>
        </div>
      </div>

      {/* Admin Password Modal */}
      <AdminPasswordModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        onSuccess={handleAdminSuccess}
      />
    </div>
  );
};

export default Home;
