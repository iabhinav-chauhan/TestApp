import {View, Text} from 'react-native'
import Avatar from '../Components/Avatar'
import Card from '../Components/Card'
import Completed from '../Components/Completed'
const ProfileScreen = () => {
  return (
    <View style={{ flex: 1,  alignItems:'center' }}>
      <Avatar/>
      <Text>Abhinav Chauhan</Text>
      <Text>@abhinav</Text>
      <Completed/>
      <Card/>
      
    </View>
  );
}

export default ProfileScreen;