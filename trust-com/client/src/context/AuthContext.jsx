import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('trustcom_token');
    const saved = localStorage.getItem('trustcom_admin');
    if (token && saved) {
      setAdmin(JSON.parse(saved));
      api
        .get('/auth/me')
        .then((res) => {
          setAdmin(res.data);
          localStorage.setItem('trustcom_admin', JSON.stringify(res.data));
        })
        .catch(() => {
          logout();
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('trustcom_token', data.token);
    localStorage.setItem('trustcom_admin', JSON.stringify(data));
    setAdmin(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('trustcom_token', data.token);
    localStorage.setItem('trustcom_admin', JSON.stringify(data));
    setAdmin(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('trustcom_token');
    localStorage.removeItem('trustcom_admin');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, register, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);





