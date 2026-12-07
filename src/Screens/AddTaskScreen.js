import {View, TextInput, Button, Text} from 'react-native'
import { useState } from 'react';
import { postTask } from '../Redux/Slice';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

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
    <View >
      <Text >Add Task</Text>
      <TextInput
          onChangeText={setText}
          placeholder='What needs to be done?'
          value={text}
      />
      <Button
        title={completed ? 'Mark as Pending' : 'Mark as Completed'}
        onPress={()=>setCompleted(!completed)}
      />
      <Button title="Save Task" onPress={saveTask}/>
    </View>
  );
}

export default AddTaskScreen;
