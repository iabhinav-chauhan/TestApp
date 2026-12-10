import {View, Text, StyleSheet} from 'react-native'
import { fetchProfile } from '../../Redux/Slice';
import { useEffect } from 'react';
import Completed from '../../Components/TaskStatus';
import { useDispatch, useSelector } from 'react-redux';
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

const styles = StyleSheet.create({
  container:{
    flex: 1,  
    alignItems:'center',
    backgroundColor: '#ffffff',
  },
  card:{
    margin: 15,
    padding:12,
    alignItems: 'center',
    backgroundColor: '#c6dcd3',
    borderRadius: 20,
    paddingHorizontal: 150,
    paddingVertical:50
  },
  cardUser:{
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  name:{
    fontWeight: 'bold',
    fontSize: 20,
  },
  username:{
    fontWeight: 'bold',
    fontSize: 15,
  },
  contactParent:{
    padding:20
  },
  contact:{
    width:'100%',
    marginTop: 15,
    flexDirection:'row',
    justifyContent:'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#999',
  },
  text:{
    fontSize:15,
    margin: 12
  },
  textdata:{
    fontWeight: 'bold',
    fontSize:15,
    margin: 12
  }

})
export default ProfileScreen;