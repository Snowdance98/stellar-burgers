import { RootState } from '../store';

export const selectCurrentOrder = (state: RootState) => state.order.order;

export const selectOrderRequest = (state: RootState) =>
  state.order.orderRequest;

export const selectOrderModalData = (state: RootState) =>
  state.order.orderModalData;

export const selectOrderLoading = (state: RootState) => state.order.isLoading;

export const selectOrderError = (state: RootState) => state.order.error;
