import {View, TextInput} from 'react-native'
import { useState, useEffect } from 'react';
import { createTask } from '../Services/api';
import { useDispatch } from 'react-redux';

const AddTaskScreen = () => {
  const dispatch = useDispatch();
  const [text, onChangeText] = useState();
  return (
    <View style={{alignItems:'center', justifyContent: 'center' }}>

      <TextInput
          onChangeText={onChangeText}
          placeholder='Here is the text field'
          value={text}
        />
    </View>
  );
}

export default AddTaskScreen;