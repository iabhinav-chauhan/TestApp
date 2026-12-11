import React from 'react';
import { Pressable, Text } from 'react-native';

import styles from './style';

const AppButton = ({ title, onPress}) => {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

export default AppButton;