import {View, Text} from 'react-native'
import { fetchProfile } from '../Redux/Slice';
import { useState, useEffect } from 'react';
import { useRoute } from '@react-navigation/native';
import Completed from '../Components/Completed';
import { useDispatch, useSelector } from 'react-redux';
const ProfileScreen = () => {
  const dispatch = useDispatch();
  const route = useRoute();
  const {id}=route.params;
  const {fetchProfile} = useSelector(state=>state.data);
  const cachedProfile = fetchProfile?.find(t=>t.id===id);

  const[profile, setProfile] = useState(cachedProfile);

  useEffect(()=>{
    dispatch(fetchProfile());
  },[id]);


  return (
    <View style={{ flex: 1,  alignItems:'center' }}>
      <Text>{profile.firstName}</Text>
      <Text>{profile.lastName}</Text>
      <Text>@{profile.username}</Text>
      <Completed/>
      <Text>{profile.email}</Text>
      <Text>{profile.phone}</Text>
    </View>
  );
}

export default ProfileScreen;