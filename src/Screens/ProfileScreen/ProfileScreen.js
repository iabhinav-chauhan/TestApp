import {View, Text, StyleSheet} from 'react-native'
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Completed from '../../Components/TaskStatus/TaskStatus';
import { fetchProfile } from '../../Redux/Slice';
import styles from './style';

const ProfileScreen = () => {
  const dispatch = useDispatch();

  const {profileData} = useSelector(state=>state.data);

  useEffect(()=>{
    dispatch(fetchProfile());
  },[dispatch]);


  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardUser}>
          <Text style={styles.name}>{profileData.firstName}</Text>
          <Text style={styles.name}>{profileData.lastName}</Text>
        </View>
          <Text style={styles.username}>@{profileData.username}</Text>
      </View>
      <Completed/>
      <View style={styles.contactParent}>
        <View style={styles.contact}>
          <Text style={styles.text}>Email </Text>
          <Text style={styles.textdata}>{profileData.email}</Text>
        </View>
        <View style={styles.contact}>
          <Text style={styles.text}>Phone</Text>
          <Text style={styles.textdata}>{profileData.phone}</Text>
        </View>
      </View>
    </View>
  );
}

export default ProfileScreen;