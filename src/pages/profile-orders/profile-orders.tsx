import { FC, useCallback, useEffect } from 'react';

import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { fetchProfileOrders } from '@slices';
import {
  selectProfileOrders,
  selectProfileOrdersError,
  selectProfileOrdersLoading
} from '@selectors';
import {
  profileOrdersWsConnect,
  profileOrdersWsDisconnect
} from '../../services/middleware/profileOrdersMiddleware';
import { useDispatch, useSelector } from '../../services/store';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectProfileOrders);
  const isLoading = useSelector(selectProfileOrdersLoading);
  const error = useSelector(selectProfileOrdersError);

  const loadOrders = useCallback(() => {
    dispatch(fetchProfileOrders());
  }, [dispatch]);

  useEffect(() => {
    loadOrders();
    dispatch(profileOrdersWsConnect());

    return () => {
      dispatch(profileOrdersWsDisconnect());
    };
  }, [dispatch, loadOrders]);

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  if (error && !orders.length) {
    return <p className='text text_type_main-medium pt-4 pl-5'>{error}</p>;
  }

  return <ProfileOrdersUI orders={orders} />;
};
