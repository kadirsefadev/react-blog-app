import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const useSessionGuard = (redirectTo: string = '/') => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      const intendedPath = location.pathname + location.search;
      navigate(redirectTo, { 
        state: { from: intendedPath },
        replace: true 
      });
    }
  }, [user, loading, navigate, location, redirectTo]);

  return { user, loading };
};
