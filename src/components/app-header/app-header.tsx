import { AppHeaderUI } from '@ui';

import { useSelector } from '../../services/store';
import { getUserData } from '../../services/UserSlise';

export const AppHeader = (): React.JSX.Element => {
  const user = useSelector(getUserData).user;
  const userName = user?.name ?? '';
  return (
    <>
      <AppHeaderUI userName={userName} />
    </>
  );
};
