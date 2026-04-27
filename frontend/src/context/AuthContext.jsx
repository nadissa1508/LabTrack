import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null); // 'colaborador', 'estudiante', 'visitante', 'admin'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const selectProfile = useCallback((profile) => {
    setUserProfile(profile);
    setCurrentUser({
      profile,
      timestamp: new Date(),
    });
    setError(null);
  }, []);

  const verifyAdminPassword = useCallback((password) => {
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

    if (password === adminPassword) {
      setCurrentUser({
        profile: 'admin',
        timestamp: new Date(),
      });
      setUserProfile('admin');
      setError(null);
      return true;
    }

    setError('Contraseña de administrador incorrecta');
    return false;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setUserProfile(null);
    setError(null);
  }, []);

  const value = {
    currentUser,
    userProfile,
    loading,
    error,
    selectProfile,
    verifyAdminPassword,
    logout,
    isAdmin: userProfile === 'admin',
    isAuthenticated: !!currentUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
