interface NoteFormValues {
  title: string;
  description: string;
  address: string;
  coordinate: object;
  userId: string;
}

interface signUpFormValues {
  email: string;
  password: string;
  name: string;
  surname: object;
  phone: string;
  address: string;
  city: string;
  job: string;
  profilePhotos: string;
}

interface signInFormValues {
  email: string;
  password: string;
}

export type { NoteFormValues, signUpFormValues, signInFormValues };
