import { ActivityIndicator, StyleSheet, View, Text } from 'react-native';
import React from 'react';
import { Formik } from 'formik';
import { Button, Input } from '@ui-kitten/components';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { AuthRoutes } from '../../utils/routes';
import { signIn } from '../../store/actions/userActions';
import { signInSchema } from '../../utils/validationSchema';

const SignIn = ({ navigation, route }) => {
  const { signInPending, signInStatus } = useSelector(
    (state: RootState) => state.user,
  );
  const dispatch: AppDispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{
          email: 'serdar@test.com',
          password: '123456',
        }}
        validationSchema={signInSchema}
        onSubmit={values => {
          dispatch(signIn(values));
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <View>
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

            <Button
              status="success"
              disabled={signInPending}
              style={styles.button}
              onPress={() => handleSubmit()}
            >
              {signInPending ? (
                <ActivityIndicator size="small" color={'black'} />
              ) : (
                'Giriş Yap'
              )}
            </Button>

            <View style={{ paddingVertical: 30 }}>
              <Text
                style={{ fontSize: 16, textAlign: 'center', marginBottom: 50 }}
              >
                Henüz bir hesabın yok mu ?
              </Text>

              <Button
                status="info"
                appearance="outline"
                style={styles.button}
                onPress={() => navigation.navigate(AuthRoutes.SIGNUP)}
              >
                Kayıt Ol
              </Button>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
};

export default SignIn;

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
    marginVertical: 15,
  },
});
