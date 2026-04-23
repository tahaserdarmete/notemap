import { configureStore } from '@reduxjs/toolkit';
import homeReducer from './slices/homeSlice';
import noteReducer from './slices/noteSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    home: homeReducer,
    notes: noteReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
