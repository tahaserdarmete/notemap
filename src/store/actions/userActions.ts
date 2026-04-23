import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  signInFormValues,
  signUpFormValues,
} from '../../models/data/formValues';
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../utils/collections';

const signUp = createAsyncThunk(
  'user/signUp',
  async (values: signUpFormValues, { rejectWithValue }) => {
    try {
      const response = await createUserWithEmailAndPassword(
        getAuth(),
        values.email,
        values.password,
      );
      await firestore()
        .collection(Collections.USERS)
        .doc(response.user.uid)
        .set(values);
      return response.user.uid;
    } catch (error: any) {
      console.error(error);
      if (error.code == 'auth/email-already-in-use') {
        return rejectWithValue('Bu email adresi ile kayıtlı kullanıcı mevcut');
      } else if (error.code == 'auth/invalid-email') {
        return rejectWithValue('Geçersiz email adresi');
      }
      return rejectWithValue(error);
    }
  },
);

const signIn = createAsyncThunk(
  'user/signIn',
  async (values: signInFormValues, { rejectWithValue }) => {
    try {
      const response = await signInWithEmailAndPassword(
        getAuth(),
        values.email,
        values.password,
      );

      return response.user.uid;
    } catch (error: any) {
      console.error(error);
      if (error.code == 'auth/invalid-credential') {
        return rejectWithValue('Kullanıcı bilgileri hatalı');
      } else if (error.code == 'auth/invalid-email') {
        return rejectWithValue('Geçersiz email adresi');
      }
      return rejectWithValue(error);
    }
  },
);

const userSignOut = createAsyncThunk(
  'user/userSignOut',
  async (_, { rejectWithValue }) => {
    await signOut(getAuth()).then(() => console.log('Çıkış Yapıldı'));
  },
);

const getUserInfo = createAsyncThunk(
  'user/getUserInfo',
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await firestore()
        .collection(Collections.USERS)
        .doc(userId)
        .get();
      console.log('USERID GELDİ: ', response.data());

      return response.data();
    } catch (error: any) {
      return rejectWithValue(error);
    }
  },
);

export { signUp, signIn, userSignOut, getUserInfo };
