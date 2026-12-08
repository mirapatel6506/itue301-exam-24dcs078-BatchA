
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

const emptyAuth = {
  customer: null,
  token: null,
  role: null,
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      const savedAuth = localStorage.getItem('auth');
      return savedAuth ? JSON.parse(savedAuth) : emptyAuth;
    } catch {
      return emptyAuth;
    }
  });

  const login = ({ customer, token, role }) => {
    const userData = { customer, token, role };

    localStorage.setItem('auth', JSON.stringify(userData));
    setAuth(userData);
  };

  const logout = () => {
    localStorage.removeItem('auth');
    setAuth(emptyAuth);
  };

  return (
    <AuthContext.Provider
      value={{
        customer: auth.customer,
        token: auth.token,
        role: auth.role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
