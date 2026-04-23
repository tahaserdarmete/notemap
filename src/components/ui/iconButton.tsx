import { Pressable, StyleSheet } from 'react-native';
import React from 'react';
import { RouteType } from '../routes/RouteType';

type Props = RouteType<'iconButton'>;

const IconButton: React.FC<Props> = ({ icon, onPress, customStyle }) => {
  return (
    <Pressable onPress={onPress} style={[styles.container, customStyle]}>
      {icon}
    </Pressable>
  );
};

export default IconButton;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
    marginVertical: 10,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
});
