import { Image, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../utils/collections';
import { CustomMarkerProps } from '../ui/customMarkerProps';

const CustomMarker: React.FC<CustomMarkerProps> = ({ note }) => {
  const [userInfo, setUserInfo] = useState(null);

  const getUserInfo = async () => {
    try {
      const data = await firestore()
        .collection(Collections.USERS)
        .doc(note.userId)
        .get();

      if (data.data()) {
        setUserInfo(data.data());
      }
    } catch (error) {
      console.log('❌ Error:', error);
    }
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  return userInfo?.profilePhotos ? (
    <Image
      source={{
        uri: userInfo.profilePhotos,
      }}
      style={{
        width: 50,
        height: 50,
        borderRadius: '50%',
        borderWidth: 5,
        borderColor: '#ba68c8',
      }}
    />
  ) : (
    <Image
      source={{
        uri: 'https://i.pinimg.com/736x/9e/83/75/9e837528f01cf3f42119c5aeeed1b336.jpg',
      }}
      style={{
        width: 50,
        height: 50,
        borderRadius: '50%',
        borderWidth: 5,
        borderColor: 'gray',
      }}
    />
  );
};

export default CustomMarker;

const styles = StyleSheet.create({});
