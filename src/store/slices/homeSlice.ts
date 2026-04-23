import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface HomeState {
  value: number;
  mapTypes: [];
  selectedMapType: object;
}

const initialState = {};

export const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    // handleChangeMapType: (state, action: PayloadAction<object>) => {
    //   state.selectedMapType = action.payload;
    // },
  },
});

export const {} = homeSlice.actions;

export default homeSlice.reducer;
