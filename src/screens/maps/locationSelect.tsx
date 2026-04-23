import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import MapView, { Marker } from 'react-native-maps';
import { ArrowRight2 } from 'iconsax-react-native';
import IconButton from '../../components/ui/iconButton';
import { HomeRoutes } from '../../utils/routes';

const LocationSelect: React.FC = ({ navigation, route }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const { myLocation, mapType } = route.params;
  const [address, setAddress] = useState('');

  const getAddressFromCoordinate = async (lat, lng) => {
    const apiKey = '';
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}&language=tr`,
      );
      const data = await response.json();
      console.log('data: ', data);
      if (data?.results && data?.results?.length > 0) {
        const formattedAddress = data.results[0].formatted_address;
        setAddress(formattedAddress);
        console.log('formattedAddress: ', formattedAddress);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSelectLocation = coordinate => {
    const location = {
      title: 'Konum',
      description: 'Seçili Konum',
      coordinate: coordinate,
    };

    getAddressFromCoordinate(coordinate.latitude, coordinate.longitude);
    console.log('location: ', location);
    setSelectedLocation(location);
  };

  console.log('adres: ', address);

  return (
    <View style={{ flex: 1 }}>
      <MapView
        mapType={mapType}
        onPress={values => handleSelectLocation(values.nativeEvent.coordinate)}
        style={styles.map}
        initialRegion={myLocation?.coordinate}
      >
        {selectedLocation ? (
          <Marker
            title={selectedLocation?.title}
            description={address}
            coordinate={selectedLocation?.coordinate}
          />
        ) : null}
      </MapView>

      {selectedLocation && (
        <View style={{ position: 'absolute', bottom: 20, right: 20 }}>
          <IconButton
            customStyle={{ backgroundColor: 'green' }}
            onPress={() =>
              navigation.navigate(HomeRoutes.ADDNOTE, {
                selectedLocation: selectedLocation,
                address: address,
              })
            }
            icon={<ArrowRight2 size={40} color="white" />}
          />
        </View>
      )}
    </View>
  );
};

export default LocationSelect;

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
