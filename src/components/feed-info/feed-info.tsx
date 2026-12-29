import { selectFeedData } from '../../services/FeedSlise';
import { useSelector } from '../../services/store';
import { FeedInfoUI } from '../ui/feed-info';

import type { TOrder } from '@utils-types';

const getOrders = (orders: TOrder[], status: string): number[] =>
  orders
    .filter((item) => item.status === status)
    .map((item) => item.number)
    .slice(0, 20);

export const FeedInfo = (): React.JSX.Element => {
  const { orders, total, totalToday, isLoading, error } = useSelector(selectFeedData);
  const feed = { orders, total, totalToday, isLoading, error };
  const readyOrders = getOrders(orders, 'done');
  const pendingOrders = getOrders(orders, 'pending');

  return (
    <FeedInfoUI readyOrders={readyOrders} pendingOrders={pendingOrders} feed={feed} />
  );
};
