import { useEffect, useState } from 'react';
import authService from '../services/authService';

const useAuth = () => {
  const [token, setToken] = useState(authService.getAuthToken());
  const [user, setUser] = useState(authService.getUser());

  useEffect(() => {
    const storageListener = () => {
      setToken(authService.getAuthToken());
      setUser(authService.getUser());
    };

    window.addEventListener('storage', storageListener);
    return () => window.removeEventListener('storage', storageListener);
  }, []);

  const refresh = () => {
    setToken(authService.getAuthToken());
    setUser(authService.getUser());
  };

  return {
    token,
    user,
    isAuthenticated: Boolean(token),
    logout: () => {
      authService.logout();
      refresh();
    },
    refresh
  };
};

export default useAuth;
