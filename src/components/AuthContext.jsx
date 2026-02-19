import React, { createContext, useState, useContext } from 'react';

// Create the context
const AuthContext = createContext(null);

// Create a Provider component to wrap our app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const signIn = (email) => {
    // In a real app, this is where you verify credentials with a backend
    setUser({ email, token: 'fake-jwt-token-123' });
  };

  const signUp = (email) => {
    setUser({ email, token: 'fake-jwt-token-123' });
  };

  const logOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access to the context
export const useAuth = () => useContext(AuthContext);