import {View, Text} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { fetchTask, putTask, removeTask} from '../Redux/Slice';
const TaskDetailScreen = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  const { id } = route.params;

  const {taskList} = useSelector(state => state.data);
  const cachedTask = taskList?.todos?.find(t=>t.id===id);
  
  const[task, setTask] = useState(cachedTask);
console.log(task);
  useEffect(()=>{
    dispatch(fetchTask());
    dispatch(putTask());
    dispatch(removeTask());
  }, [id]);

  return (
    <View style={{ flex: 1}}>
      <Text>{task.todo}</Text>
      <Text>Task id {task.id}</Text>
      <Text>Owner(user id){task.userId}</Text>
      <Text>Status {task.completed ? 'Completed': 'Pending'}</Text>
    </View>
  );
}

export default TaskDetailScreen;