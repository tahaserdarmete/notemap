import {
  ActivityIndicator,
  StyleSheet,
  View,
  ScrollView,
  Alert,
} from 'react-native';
import React, { useEffect } from 'react';
import { Formik } from 'formik';
import { Button, Input } from '@ui-kitten/components';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { signUp } from '../../store/actions/userActions';
import { resetSignUpState } from '../../store/slices/userSlice';
import { signUpSchema } from '../../utils/validationSchema';
import { AuthRoutes } from '../../utils/routes';

const SignUp = ({ navigation, route }) => {
  const { signUpPending, signUpStatus, errorMessage } = useSelector(
    (state: RootState) => state.user,
  );
  const dispatch: AppDispatch = useDispatch();

  // Ekran açıldığında signUp state'ini sıfırla
  React.useEffect(() => {
    dispatch(resetSignUpState());
  }, [dispatch]);

  useEffect(() => {
    if (signUpStatus) {
      navigation.navigate(AuthRoutes.SIGNIN);
    } else if (errorMessage) {
      Alert.alert(errorMessage);
    }
  }, [signUpStatus, errorMessage, navigation]);

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{
          email: '',
          password: '',
          name: '',
          surname: '',
          phone: '',
          address: '',
          city: '',
          job: '',
          profilePhotos: '',
        }}
        validationSchema={signUpSchema}
        onSubmit={values => {
          dispatch(signUp(values));
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => {
          return (
            <ScrollView>
              <Input
                status={errors.email ? 'danger' : 'info'}
                caption={errors.email}
                size="large"
                style={styles.input}
                label="Email"
                placeholder="email giriniz..."
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
              />

              <Input
                secureTextEntry
                status={errors.password ? 'danger' : 'info'}
                caption={errors.password}
                size="large"
                style={styles.input}
                label="Şifre"
                placeholder="şifre giriniz..."
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
              />

              <Input
                status={errors.name ? 'danger' : 'info'}
                caption={errors.name}
                size="large"
                style={styles.input}
                label="İsim"
                placeholder="isim giriniz..."
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                value={values.name}
              />

              <Input
                status={errors.surname ? 'danger' : 'info'}
                caption={errors.surname}
                size="large"
                style={styles.input}
                label="Soyisim"
                placeholder="soyisim giriniz..."
                onChangeText={handleChange('surname')}
                onBlur={handleBlur('surname')}
                value={values.surname}
              />

              <Input
                status={errors.phone ? 'danger' : 'info'}
                caption={errors.phone}
                size="large"
                style={styles.input}
                label="Telefon"
                placeholder="telefon giriniz..."
                onChangeText={handleChange('phone')}
                onBlur={handleBlur('phone')}
                value={values.phone}
              />

              <Input
                status={errors.job ? 'danger' : 'info'}
                caption={errors.job}
                size="large"
                style={styles.input}
                label="Meslek"
                placeholder="meslek giriniz..."
                onChangeText={handleChange('job')}
                onBlur={handleBlur('job')}
                value={values.job}
              />

              <Input
                status={errors.city ? 'danger' : 'info'}
                caption={errors.city}
                size="large"
                style={styles.input}
                label="Şehir"
                placeholder="şehir giriniz..."
                onChangeText={handleChange('city')}
                onBlur={handleBlur('city')}
                value={values.city}
              />

              <Input
                multiline
                status={errors.address ? 'danger' : 'info'}
                caption={errors.address}
                size="large"
                style={styles.input}
                label="Adres"
                placeholder="adres giriniz..."
                onChangeText={handleChange('address')}
                onBlur={handleBlur('address')}
                value={values.address}
              />

              <Button
                status="success"
                disabled={signUpPending}
                style={styles.button}
                onPress={handleSubmit}
              >
                {signUpPending ? (
                  <ActivityIndicator size="small" color={'black'} />
                ) : (
                  'Kayıt Ol'
                )}
              </Button>
            </ScrollView>
          );
        }}
      </Formik>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 10,
  },

  button: {
    marginVertical: 15,
  },
  input: {
    marginVertical: 5,
  },
});
