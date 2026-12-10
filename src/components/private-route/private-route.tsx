import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import { selectIsLoggedIn } from '../../redux/auth/auth-selectors';

interface PrivateRouteProps {
  children: ReactNode;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const isLoggedIn = useAppSelector(selectIsLoggedIn);

  return isLoggedIn ? <>{children}</> : <Navigate to="/" replace />;
}
