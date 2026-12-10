import {View, TextInput, Text, StyleSheet} from 'react-native'
import { useState } from 'react';
import { postTask } from '../../Redux/Slice';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AppButton from '../../Components/AppButton';

const AddTaskScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [text, setText] = useState('');
  const [completed, setCompleted] = useState(false);
  const saveTask = () => {
    dispatch(postTask({ todo: text, completed, userId: 1}));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Task</Text>

      <TextInput
          style={styles.textInput}
          onChangeText={setText}
          placeholder='What needs to be done?'
          value={text}
      />

      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <AppButton
            title={completed ? 'Mark as Pending' : 'Mark as Completed'}
            onPress={()=>setCompleted(!completed)}
          />
        </View>
        <View style={styles.button}>
          <AppButton title="Save Task" onPress={saveTask}/>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  text:{
    margin: 5,
    fontSize: 25,
    fontWeight: 'bold',
  },
  textInput:{
    height: 100,
    margin: 10,
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
  },
  buttonContainer:{
    padding: 15,
  },
  button:{
    marginVertical: 5,
    borderRadius: 10,
  }
})

export default AddTaskScreen;
