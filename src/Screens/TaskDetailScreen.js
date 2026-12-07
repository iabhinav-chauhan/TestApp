import {View, Text, Button} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { fetchTask, removeTask, toggleCompleted} from '../Redux/Slice';
const TaskDetailScreen = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  const { id } = route.params;

  const {taskList} = useSelector(state => state.data);
  const cachedTask = taskList?.find(t=>t.id===id);
  
  const navigation = useNavigation();
  const clearTask = () => {
      dispatch(removeTask(id));
      navigation.goBack();
    };

  useEffect(()=>{
    dispatch(fetchTask(id));
  }, []);

  const taskStatus = () =>{
    dispatch(toggleCompleted(id));
    navigation.goBack();
  }

  return (
    <View style={{ flex: 1}}>
      <Text>{cachedTask.todo}</Text>
      <Text>Task id {cachedTask.id}</Text>
      <Text>Owner(user id){cachedTask.userId}</Text>
      <Text>Status {cachedTask.completed ? 'Completed': 'Pending'}</Text>
      <Button
        title={cachedTask.completed ? 'Mark as Pending' : 'Mark as Completed'}
        onPress={()=>taskStatus()}
      />
      <Button title="Delete"  onPress={()=>clearTask()} />
    </View>
  );
}

export default TaskDetailScreen;