// Custom Hook: useAuth
// Ready to fetch and stream Supabase Auth sessions

import { useState, useEffect } from 'react';
import { User } from '@/types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Tomorrow: Connect with supabase.auth.onAuthStateChange
    setLoading(false);
  }, []);

  return {
    user,
    loading,
    isAuthenticated: !!user,
  };
};

export default useAuth;
