import {View, Text, StyleSheet} from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { fetchTask, removeTask, toggleCompleted} from '../../Redux/Slice';
import AppButton from '../../Components/AppButton';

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

  if (!cachedTask) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.todos}>{cachedTask.todo}</Text>
      
      <View>
        <View style={styles.row}>
          <Text style={styles.text}>Task id </Text>
          <Text style={styles.textData}>{cachedTask.id}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.text}>Owner(user id)</Text>
          <Text style= {styles.textData}>{cachedTask.userId}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.text}>Status </Text>
          <Text style={styles.textData}>{cachedTask.completed ? 'Completed': 'Not Completed'}</Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <AppButton
            title={cachedTask.completed ? 'Mark as Pending' : 'Mark as Completed'}
            
            onPress={()=>taskStatus()}
          />
        </View>

        <View style={styles.button}>
          <AppButton title="Delete" onPress={()=>clearTask()} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 10
  },
  todos:{
    fontWeight: 'bold',
    fontSize: 30,
  },
  text:{
    color: '#999',
    fontSize: 15,
    margin: 10,
  },
  textData:{
    fontWeight: 'bold',
    fontSize: 15,
    margin: 10
  },
  row: {
    flexDirection:'row',
    justifyContent:'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#999',
  },
  buttonContainer:{
    padding: 15,
    marginTop: 'auto'
  },
  button:{
    marginVertical: 6,
    borderRadius: 10,
  }

})

export default TaskDetailScreen;