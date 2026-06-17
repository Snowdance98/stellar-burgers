import { Middleware } from '@reduxjs/toolkit';

import { feedWsMessage } from '../slices/feedSlice';

const FEED_WS_CONNECT = 'feed/ws/connect';
const FEED_WS_DISCONNECT = 'feed/ws/disconnect';

export const feedWsConnect = () => ({ type: FEED_WS_CONNECT });
export const feedWsDisconnect = () => ({ type: FEED_WS_DISCONNECT });

export const feedMiddleware: Middleware = (store) => {
  let socket: WebSocket | null = null;

  return (next) => (action) => {
    const { dispatch } = store;

    if ((action as { type: string }).type === FEED_WS_CONNECT) {
      if (socket !== null) {
        return next(action);
      }

      const wsUrl = `${process.env.BURGER_API_URL?.replace(/^https/, 'wss').replace(/^http/, 'ws')}/orders/all`;
      socket = new WebSocket(wsUrl);

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.success) {
          dispatch(
            feedWsMessage({
              orders: data.orders,
              total: data.total,
              totalToday: data.totalToday
            })
          );
        }
      };
    }

    if ((action as { type: string }).type === FEED_WS_DISCONNECT) {
      if (socket) {
        socket.close();
        socket = null;
      }
    }

    return next(action);
  };
};
