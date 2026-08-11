import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USERS } from '../data/initialMockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load current user from localStorage or default to student Aarav Sharma
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('campus_portal_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_USERS[0]; // Default Aarav (Student)
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('campus_portal_all_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_USERS;
  });

  useEffect(() => {
    localStorage.setItem('campus_portal_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('campus_portal_all_users', JSON.stringify(users));
  }, [users]);

  // Quick switch role helper for easy demoing
  const switchRole = (roleName) => {
    if (roleName === 'student') {
      const std = users.find(u => u.role === 'student') || INITIAL_USERS[0];
      setCurrentUser(std);
    } else if (roleName === 'organizer') {
      const org = users.find(u => u.role === 'organizer') || INITIAL_USERS[4];
      setCurrentUser(org);
    } else if (roleName === 'admin') {
      const adm = users.find(u => u.role === 'admin') || INITIAL_USERS[9];
      setCurrentUser(adm);
    }
  };

  const login = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      return { success: true, user: found };
    }
    return { success: false, message: 'Invalid credentials. Try aarav.sharma@campus.edu or admin@campus.edu' };
  };

  const signup = (userData) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.name)}`,
      verificationStatus: userData.role === 'organizer' ? 'pending' : 'verified',
      ...userData
    };
    const updated = [newUser, ...users];
    setUsers(updated);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const updateUserProfile = (updatedFields) => {
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      setUsers,
      switchRole,
      login,
      signup,
      logout,
      updateUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
