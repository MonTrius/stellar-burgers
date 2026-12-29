import { ProfileMenuUI } from '@ui';
import { useLocation, useNavigate } from 'react-router-dom';

import { useDispatch } from '../../services/store';
import { getLogoutUser } from '../../services/UserSlise';

export const ProfileMenu = (): React.JSX.Element => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    void dispatch(getLogoutUser());
    void navigate('/Login');
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};
