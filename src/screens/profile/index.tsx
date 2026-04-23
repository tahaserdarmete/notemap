import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Button } from '@ui-kitten/components';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { userSignOut } from '../../store/actions/userActions';

const Profile = () => {
  const dispatch: AppDispatch = useDispatch();

  const { userInfo } = useSelector((state: RootState) => state.user);

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
          Kullanıcı Bilgileri
        </Text>
      </View>

      <View style={{ alignItems: 'center' }}>
        <Image
          source={{
            uri: userInfo?.profilePhotos,
          }}
          style={{
            width: 150,
            height: 150,
            borderRadius: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            objectFit: 'cover',
          }}
        />
      </View>

      <View style={styles.wrapper}>
        <Text style={styles.title}>Adı: </Text>
        <Text style={styles.desc}>{userInfo?.name}</Text>
      </View>

      <View style={styles.wrapper}>
        <Text style={styles.title}>Soyadı: </Text>
        <Text style={styles.desc}>{userInfo?.surname}</Text>
      </View>

      <View style={styles.wrapper}>
        <Text style={styles.title}>Adres: </Text>
        <Text style={styles.desc}>{userInfo?.address}</Text>
      </View>

      <View style={styles.wrapper}>
        <Text style={styles.title}>Email: </Text>
        <Text style={styles.desc}>{userInfo?.email}</Text>
      </View>

      <View style={styles.wrapper}>
        <Text style={styles.title}>Meslek: </Text>
        <Text style={styles.desc}>{userInfo?.job}</Text>
      </View>

      <View style={styles.wrapper}>
        <Text style={styles.title}>Telefon Numarası: </Text>
        <Text style={styles.desc}>{userInfo?.phone}</Text>
      </View>

      <Button style={styles.button} onPress={() => dispatch(userSignOut())}>
        Çıkış Yap
      </Button>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    gap: 20,
    marginTop: 20,
    paddingHorizontal: 20,
  },

  wrapper: {
    flexDirection: 'row',
    marginVertical: 5,
    textAlign: 'left',
  },

  title: {
    fontSize: 17,
    fontWeight: 'light',
  },

  button: {
    marginVertical: 50,
    backgroundColor: 'red',
  },

  desc: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
