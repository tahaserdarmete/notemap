import { ActivityIndicator, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { Formik } from 'formik';
import { Button, Input } from '@ui-kitten/components';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { addNote } from '../../store/actions/notesActions';
import { NoteFormValues } from '../../models/data/formValues';
import { HomeRoutes } from '../../utils/routes';

const AddNote = ({ navigation, route }) => {
  const { selectedLocation, address } = route.params;
  const { userId } = useSelector((state: RootState) => state.user);
  const { pendingAdd, addStatus } = useSelector(
    (state: RootState) => state.notes,
  );
  const dispatch: AppDispatch = useDispatch();

  const noteSchema = Yup.object().shape({
    title: Yup.string()
      .min(2, 'en az 2 karakter olmalı')
      .max(50, 'en fazla 50 karakter olmalı')
      .required('Boş gönderilemez'),
    description: Yup.string()
      .min(2, 'en az 2 karakter olmalı')
      .max(50, 'en fazla 50 karakter olmalı')
      .required('Boş gönderilemez'),
    address: Yup.string()
      .min(20, 'en az 20 karakter olmalı')
      .max(500, 'en fazla 500 karakter olmalı')
      .required('Boş gönderilemez'),
  });

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{
          title: '',
          description: '',
          address: address,
          coordinate: selectedLocation.coordinate,
          userId: userId,
        }}
        validationSchema={noteSchema}
        onSubmit={values => {
          dispatch(addNote(values)).then(() => {
            navigation.navigate(HomeRoutes.HOME);
          });
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <View>
            <Input
              status={errors.title ? 'danger' : 'info'}
              caption={errors.title}
              size="large"
              style={styles.input}
              label="Başlık"
              placeholder="Place your text"
              onChangeText={handleChange('title')}
              onBlur={handleBlur('title')}
              value={values.title}
            />

            <Input
              multiline
              status={errors.description ? 'danger' : 'info'}
              caption={errors.description}
              size="large"
              style={styles.input}
              label="Açıklama"
              placeholder="Place your text"
              onChangeText={handleChange('description')}
              onBlur={handleBlur('description')}
              value={values.description}
            />

            <Input
              status={errors.address ? 'danger' : 'info'}
              caption={errors.address}
              multiline
              size="large"
              style={styles.input}
              label="Adres"
              placeholder="Place your text"
              onChangeText={handleChange('address')}
              onBlur={handleBlur('address')}
              value={values.address}
            />

            <Button
              disabled={pendingAdd}
              style={styles.button}
              onPress={() => handleSubmit()}
            >
              {pendingAdd ? (
                <ActivityIndicator size="small" color={'black'} />
              ) : (
                'Kaydet'
              )}
            </Button>
          </View>
        )}
      </Formik>
    </View>
  );
};

export default AddNote;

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
