import * as Yup from 'yup';

const signUpSchema = Yup.object().shape({
  email: Yup.string()
    .min(2, 'en az 2 karakter olmalı')
    .max(50, 'en fazla 50 karakter olmalı')
    .required('Boş gönderilemez')
    .email('Geçersiz email'),

  password: Yup.string()
    .min(6, 'en az 6 karakter olmalı')
    .required('Boş gönderilemez'),

  name: Yup.string().required('Boş gönderilemez'),
  surname: Yup.string().required('Boş gönderilemez'),
  phone: Yup.string().required('Boş gönderilemez'),
  address: Yup.string().required('Boş gönderilemez'),
  city: Yup.string().required('Boş gönderilemez'),
  job: Yup.string().required('Boş gönderilemez'),
});

const signInSchema = Yup.object().shape({
  email: Yup.string()
    .min(2, 'en az 2 karakter olmalı')
    .max(50, 'en fazla 50 karakter olmalı')
    .required('Boş gönderilemez')
    .email('Geçersiz format'),
  password: Yup.string()
    .min(2, 'en az 2 karakter olmalı')
    .max(50, 'en fazla 50 karakter olmalı')
    .required('Boş gönderilemez'),
});

export { signUpSchema, signInSchema };
