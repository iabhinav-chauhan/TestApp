import {StyleSheet, View, Text} from 'react-native';

const App = () => {
  return(
    <View style={styles.container}>
      <Text selectable>
        New App
      </Text>
    </View>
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
