import api from './api';

const saveToken = (token) => {
  localStorage.setItem('authToken', token);
};

const saveUser = (user) => {
  localStorage.setItem('authUser', JSON.stringify(user || null));
};

const getToken = () => localStorage.getItem('authToken');

const getUser = () => {
  const raw = localStorage.getItem('authUser');
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const removeAuth = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('authUser');
};

const register = async (payload) => {
  const response = await api.post('/auth/register', payload);
  saveToken(response.data.token);
  saveUser(response.data.user);
  return response.data;
};

const login = async (payload) => {
  const response = await api.post('/auth/login', payload);
  saveToken(response.data.token);
  saveUser(response.data.user);
  return response.data;
};

const logout = () => {
  removeAuth();
};

const getAuthToken = getToken;

export default { register, login, logout, getAuthToken, getUser };
