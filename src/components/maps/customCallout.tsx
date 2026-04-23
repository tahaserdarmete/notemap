import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { InfoCircle, RouteSquare } from 'iconsax-react-native';

const CustomCallout: React.FC = ({ note }) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          marginBottom: 7,
        }}
      >
        <InfoCircle size={25} color="blue" variant="Bold" />
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Bilgi</Text>
      </View>

      <Text
        style={{ fontSize: 16, fontWeight: '600', textTransform: 'capitalize' }}
      >
        {note?.title}
      </Text>
      <Text style={{ fontSize: 14 }}>{note?.description}</Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          marginTop: 8,
          paddingTop: 10,
          borderTopWidth: 1,
          borderColor: 'gray',
        }}
      >
        <RouteSquare size={25} color="blue" variant="Bold" />
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
          }}
        >
          Adres
        </Text>
      </View>
      <Text style={{ fontSize: 13, marginTop: 7 }}>{note.address}</Text>
    </View>
  );
};

export default CustomCallout;

const styles = StyleSheet.create({
  container: {
    width: 250,
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
});
