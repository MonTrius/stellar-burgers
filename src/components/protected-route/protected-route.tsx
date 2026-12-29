import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useSelector } from '../../services/store';
import { getUserData } from '../../services/UserSlise';
import { Preloader } from '../ui/preloader';

type ProtectedRouteProps = {
  children: React.JSX.Element;
  onlyAuthorized?: boolean;
};

export const ProtectedRoute = ({
  children,
  onlyAuthorized,
}: ProtectedRouteProps): React.JSX.Element => {
  const location = useLocation();

  const { isAuthChecked, isAuthenticated } = useSelector(getUserData);

  if (!isAuthChecked) {
    return <Preloader />;
  }

  if (!onlyAuthorized && !isAuthenticated) {
    return <Navigate replace to="/login" state={{ from: location }} />;
  }

  if (onlyAuthorized && isAuthenticated) {
    const from = (location.state as { from?: Location } | null)?.from;
    return <Navigate to={from?.pathname ?? '/'} replace />;
  }

  return children ? children : <Outlet />;
};
