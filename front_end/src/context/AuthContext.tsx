import React, { useEffect, useState, createContext, useContext } from 'react';
import { CampusUser, UserRole } from '../types';
import { initialUsers } from '../services/mockData';
interface AuthContextType {
  currentUser: CampusUser | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (
  user: Omit<CampusUser, 'id' | 'createdAt' | 'status'>)
  => Promise<boolean>;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: {children: ReactNode;}) {
  const [currentUser, setCurrentUser] = useState<CampusUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  // Load from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('campus_user');
    const storedToken = localStorage.getItem('campus_token');
    if (storedUser && storedToken) {
      setCurrentUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);
  const login = async (email: string, password?: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Find user in mock data
    // In a real app, we would verify password hash. Here we just check existence.
    const user = initialUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (user) {
      if (user.status === 'INACTIVE') {
        alert('Your account has been deactivated. Please contact admin.');
        return false;
      }
      const mockToken = btoa(`${user.id}:${user.email}:${Date.now()}`);
      setCurrentUser(user);
      setToken(mockToken);
      localStorage.setItem('campus_user', JSON.stringify(user));
      localStorage.setItem('campus_token', mockToken);
      return true;
    }
    return false;
  };
  const register = async (
  newUser: Omit<CampusUser, 'id' | 'createdAt' | 'status'>)
  : Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Check if email exists
    if (initialUsers.some((u) => u.email === newUser.email)) {
      return false;
    }
    const user: CampusUser = {
      ...newUser,
      id: `u${Date.now()}`,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      avatar: newUser.name.charAt(0).toUpperCase()
    };
    // In a real app, this would go to DB.
    // Here we'll just log him in immediately, but note that `initialUsers`
    // in mockData won't persist across reloads unless we move users to DataContext entirely.
    // For this demo, we'll assume the DataContext will pick up the new user if we add it there too.
    const mockToken = btoa(`${user.id}:${user.email}:${Date.now()}`);
    setCurrentUser(user);
    setToken(mockToken);
    localStorage.setItem('campus_user', JSON.stringify(user));
    localStorage.setItem('campus_token', mockToken);
    return true;
  };
  const logout = () => {
    setCurrentUser(null);
    setToken(null);
    localStorage.removeItem('campus_user');
    localStorage.removeItem('campus_token');
  };
  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        token,
        login,
        register,
        logout
      }}>

      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}