import {View, TextInput, Text} from 'react-native'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import AppButton from '../../Components/AppButton/AppButton';
import { postTask } from '../../Redux/Slice';
import styles from './style';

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

export default AddTaskScreen;
