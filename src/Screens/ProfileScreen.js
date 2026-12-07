import {View, Text} from 'react-native'
import { fetchProfile } from '../Redux/Slice';
import { useEffect } from 'react';
import Completed from '../Components/TaskStatus';
import { useDispatch, useSelector } from 'react-redux';
const ProfileScreen = () => {
  const dispatch = useDispatch();

  const {profileData} = useSelector(state=>state.data);

  useEffect(()=>{
    dispatch(fetchProfile());
  },[dispatch]);


  return (
    <View style={{ flex: 1,  alignItems:'center' }}>
      <Text>{profileData.firstName}</Text>
      <Text>{profileData.lastName}</Text>
      <Text>@{profileData.username}</Text>
      <Completed/>
      <Text>{profileData.email}</Text>
      <Text>{profileData.phone}</Text>
    </View>
  );
}

export default ProfileScreen;