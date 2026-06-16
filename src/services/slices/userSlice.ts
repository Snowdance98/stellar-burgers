import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUserApi } from '@api';
import { getCookie } from '../../utils/cookie';
import { TUser } from '@utils-types';

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (): Promise<TUser | null> => {
    if (!getCookie('accessToken')) {
      return null;
    }

    const data = await getUserApi();

    if (data?.success) {
      return data.user;
    }

    return null;
  }
);

export type TUserState = {
  user: TUser | null;
  isAuthChecked: boolean;
  isLoading: boolean;
  error: string | null;
};

const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
  isLoading: false,
  error: null
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checkUserAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = action.payload;
      })
      .addCase(checkUserAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = null;
        state.error = action.error.message ?? 'Ошибка проверки авторизации';
      });
  }
});

export default userSlice.reducer;
