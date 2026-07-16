import { useAuthContext } from '@/contexts/AuthContext';

export const useAuth = () => {
  const {
    user,
    session,
    loading,
    error,
    message,
    signIn,
    signUp,
    signOut,
    forgotPassword,
    resetPassword,
    clearMessages,
  } = useAuthContext();

  return {
    user,
    session,
    loading,
    error,
    message,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    forgotPassword,
    resetPassword,
    clearMessages,
  };
};

export default useAuth;

