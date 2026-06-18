import { RootState } from '../store';

export const selectUser = (state: RootState) => state.user.user;

export const selectIsAuthenticated = (state: RootState) =>
  Boolean(state.user.user);

export const selectIsAuthChecked = (state: RootState) =>
  state.user.isAuthChecked;

export const selectUserName = (state: RootState) => state.user.user?.name;

export const selectUserLoading = (state: RootState) => state.user.isLoading;

export const selectUserError = (state: RootState) => state.user.error;
