import {StyleSheet, View, Text} from 'react-native';
import { NavigationContainer} from '@react-navigation/native';
import { Provider } from 'react-redux';
import store from './src/Redux/Store';
import StackScreen from './src/Navigation/StackNavigation';

const App = () => {
  return(
    <Provider store={store}>
      <NavigationContainer>
        <StackScreen/>
      </NavigationContainer>
    </Provider>
  )
};


const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: 'Black',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
export default App;
