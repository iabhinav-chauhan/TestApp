import React, { useState } from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const Avatar = ({ uri= "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-image-182145777.jpg", firstName = '', lastName = '', size = 80 }) => {
  const [imageError, setImageError] = useState(false);

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  if (uri && !imageError) {
    return (
      <Image
        source={{ uri }}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <View
      style={[styles.fallback,{ width: size, height: size, borderRadius: size / 2 }]}>
        <Text>Abhinav Chauhan</Text>
        <Text>abhinav@gmail.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#050505',
  },
  fallback: {
    backgroundColor: '#8a7878',
    justifyContent: 'center',
    // alignItems: 'center',
  },
  initials: {
    fontWeight: '700',
    color: '#554e4e',
  },
});

export default Avatar;