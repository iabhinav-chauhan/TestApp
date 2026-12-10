import {Text, StyleSheet} from 'react-native';


const AppText = ({ children, textStyle }) => {
  return (
    <Text style={[styles.taskText,textStyle]}>
      {children}
    </Text>
  );
};

const styles= StyleSheet.create({
    taskText:{
       flex: 1,
       fontSize: 15,
       color: '#2b2b2b',
    }

})

export default AppText;