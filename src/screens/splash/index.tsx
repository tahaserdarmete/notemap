import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Splash = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={'large'} color={'gray'} />
      <Text style={{ fontSize: 18 }}>Yükleniyor...</Text>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
