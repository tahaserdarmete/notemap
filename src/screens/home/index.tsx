import {
  View,
  StyleSheet,
  Platform,
  PermissionsAndroid,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import MapView, { Callout, Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import CustomMarker from '../../components/maps/customMarker';
import CustomCallout from '../../components/maps/customCallout';
import IconButton from '../../components/ui/iconButton';
import { Add, Map, Profile } from 'iconsax-react-native';
import { AppDispatch, RootState } from '../../store/store';
import { MapTypes } from '../../utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { getNotes } from '../../store/actions/notesActions';
import { HomeRoutes, ProfileRoutes } from '../../utils/routes';
import { Note } from '../../models/data/noteState';
import { getUserInfo } from '../../store/actions/userActions';

const Home: React.FC = ({ navigation }) => {
  const { notes, pending } = useSelector((state: RootState) => state.notes);
  const { userId, userInfo } = useSelector((state: RootState) => state.user);
  const [myLocation, setMyLocation] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);
  const [mapType, setMapType] = useState(MapTypes.standard);
  const dispatch: AppDispatch = useDispatch();

  const changeMapType = () => {
    switch (mapType) {
      case MapTypes.standard:
        setMapType(MapTypes.satellite);
        break;

      case MapTypes.satellite:
        setMapType(MapTypes.hybrid);
        break;

      case MapTypes.hybrid:
        setMapType(MapTypes.terrain);
        break;

      case MapTypes.terrain:
        setMapType(MapTypes.mutedStandard);
        break;

      case MapTypes.mutedStandard:
        setMapType(MapTypes.satelliteFlyover);
        break;

      case MapTypes.satelliteFlyover:
        setMapType(MapTypes.hybridFlyover);
        break;

      case MapTypes.hybridFlyover:
        setMapType(MapTypes.standard);
        break;
    }
  };

  const getMyLocations = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );

      if (granted == 'granted') {
        Geolocation.getCurrentPosition(info => {
          setMyLocation({
            title: 'Konumum',
            description: userId,
            coordinate: {
              latitude: info.coords.latitude,
              longitude: info.coords.longitude,
              latitudeDelta: 0.3,
              longitudeDelta: 0.1,
            },
          });

          console.log('Konumum: ', info);
        });
      }
    } else if (Platform.OS === 'ios') {
      Geolocation.requestAuthorization();
      Geolocation.getCurrentPosition(
        info => {
          setMyLocation({
            title: 'Şuanki Konumum',
            description: '',
            coordinate: {
              latitude: info.coords.latitude,
              longitude: info.coords.longitude,
              latitudeDelta: 0.3,
              longitudeDelta: 0.1,
            },
          });
        },
        error => console.warn('Konum hatasi: ', error),
        { enableHighAccuracy: true },
      );
    }
  };

  useEffect(() => {
    getMyLocations();
    dispatch(getNotes());
  }, []);

  useEffect(() => {
    if (userId) {
      dispatch(getUserInfo(userId));
    }
  }, [userId]);

  return (
    <View style={styles.container}>
      {pending ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size={'large'} color={'gray'} />
        </View>
      ) : (
        <MapView
          mapType={mapType}
          style={styles.map}
          initialRegion={myLocation?.coordinate}
        >
          {notes.map((note: Note) => (
            <Marker
              key={note.id}
              title={note.title}
              description={note.description}
              coordinate={{
                latitude: note.coordinate?.latitude,
                longitude: note.coordinate?.longitude,
                latitudeDelta: 0.3,
                longitudeDelta: 0.1,
              }}
            >
              <CustomMarker note={note} />

              <Callout>
                <CustomCallout note={note} />
              </Callout>
            </Marker>
          ))}

          {myLocation ? (
            <Marker
              title={myLocation?.title}
              description={myLocation?.description}
              coordinate={myLocation?.coordinate}
            >
              {userInfo?.profilePhotos ? (
                <Image
                  source={{
                    uri: userInfo?.profilePhotos,
                  }}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    borderWidth: 5,
                    borderColor: '#42f035c1',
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
              )}
            </Marker>
          ) : null}
        </MapView>
      )}
      <View style={{ position: 'absolute', bottom: 20, right: 20 }}>
        <IconButton
          customStyle={{ backgroundColor: 'green' }}
          onPress={() =>
            navigation.navigate(HomeRoutes.LOCATIONSELECT, {
              myLocation: myLocation,
              mapType: mapType,
            })
          }
          icon={<Add size={40} color="white" />}
        />

        <IconButton
          customStyle={{ backgroundColor: 'white' }}
          onPress={() => changeMapType()}
          icon={<Map size={32} color="#2CCCE4" variant="Bold" />}
        />
      </View>

      <View style={{ position: 'absolute', top: 50, left: 20 }}>
        <IconButton
          customStyle={{ backgroundColor: 'white' }}
          onPress={() => navigation.navigate(ProfileRoutes.PROFILE)}
          icon={<Profile size={32} color="#000000" variant="Bold" />}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
  },
});

export default Home;
