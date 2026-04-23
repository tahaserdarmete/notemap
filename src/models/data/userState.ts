interface userInfo {
  email?: string;
  password?: string;
  name?: string;
  surname?: object;
  phone?: string;
  address?: string;
  city?: string;
  job?: string;
  profilePhotos?: string;
}

interface userState {
  signUpStatus: boolean;
  signUpPending: boolean;
  userId: string;
  errorMessage: string | unknown;
  modalVisible: boolean;
  signInPending: boolean;
  signInStatus: boolean;
  userInfo?: userInfo;
}

export type { userState };
