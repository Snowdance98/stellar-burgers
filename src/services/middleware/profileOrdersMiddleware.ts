import { Middleware } from '@reduxjs/toolkit';

import { getCookie } from '../../utils/cookie';
import { profileOrdersWsMessage } from '../slices/profileOrdersSlice';

const PROFILE_ORDERS_WS_CONNECT = 'profileOrders/ws/connect';
const PROFILE_ORDERS_WS_DISCONNECT = 'profileOrders/ws/disconnect';

export const profileOrdersWsConnect = () => ({
  type: PROFILE_ORDERS_WS_CONNECT
});

export const profileOrdersWsDisconnect = () => ({
  type: PROFILE_ORDERS_WS_DISCONNECT
});

export const profileOrdersMiddleware: Middleware = (store) => {
  let socket: WebSocket | null = null;

  return (next) => (action) => {
    const { dispatch } = store;

    if ((action as { type: string }).type === PROFILE_ORDERS_WS_CONNECT) {
      if (socket !== null) {
        return next(action);
      }

      const token = getCookie('accessToken');
      const wsUrl = `${process.env.BURGER_API_URL?.replace(/^https/, 'wss').replace(/^http/, 'ws')}/orders?token=${token}`;
      socket = new WebSocket(wsUrl);

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.success) {
          dispatch(profileOrdersWsMessage(data.orders));
        }
      };
    }

    if ((action as { type: string }).type === PROFILE_ORDERS_WS_DISCONNECT) {
      if (socket) {
        socket.close();
        socket = null;
      }
    }

    return next(action);
  };
};
