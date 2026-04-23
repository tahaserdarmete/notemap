import { createSlice } from '@reduxjs/toolkit';
import { userState } from '../../models/data/userState';
import { getUserInfo, signIn, signUp } from '../actions/userActions';

const initialState: userState = {
  userId: '',
  userInfo: {},
  signUpPending: false,
  signInPending: false,
  signUpStatus: false,
  signInStatus: false,
  errorMessage: '',
  modalVisible: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    resetSignUpState: state => {
      state.signUpStatus = false;
      state.errorMessage = '';
      state.signUpPending = false;
      state.userId = '';
      state.modalVisible = false;
    },
    setUid: (state, action) => {
      state.userId = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(signUp.pending, (state, action) => {
        state.signUpPending = true;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.userId = action.payload;
        state.modalVisible = true;
        state.signUpStatus = true;
        state.signUpPending = false;
      })
      .addCase(signUp.rejected, (state, action) => {
        state.errorMessage = action.payload;
        state.modalVisible = true;
        state.signUpPending = false;
        state.signUpStatus = false;
      })
      .addCase(signIn.pending, (state, action) => {
        state.signInPending = true;
        state.modalVisible = false;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.userId = action.payload;
        state.modalVisible = true;
        state.signInStatus = true;
        state.signInPending = false;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.errorMessage = action.payload;
        state.modalVisible = true;
        state.signInPending = false;
        state.signInStatus = false;
      })
      .addCase(getUserInfo.fulfilled, (state, action) => {
        state.userInfo = action.payload;
      });
  },
});

export const { resetSignUpState, setUid } = userSlice.actions;

export default userSlice.reducer;
