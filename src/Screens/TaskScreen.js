import React, {useEffect} from 'react';
import { StyleSheet, Text, View, Pressable,FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid/static';
import { useDispatch, useSelector } from 'react-redux';
import {fetchData} from '../Redux/Slice';

const TaskScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {taskList} = useSelector(state =>state.data);

  useEffect(()=>{
        dispatch(fetchData());
    },[]);
    console.log(taskList);
  const tap = (id) => navigation.navigate('Task', {id});
  const tap2 = () => navigation.navigate('New Task');

  return (
    
    <View>
      <Pressable onPress={tap2} style={styles.addButton} >
        <FontAwesomeFreeSolid name="plus" size={16} color="#007AFF" />
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>
      <FlatList style = {styles.container}
        data={taskList.todos}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>(
                <Pressable onPress={()=>tap(item.id)}>
                <View style={styles.list}>
                  <Text>{item.todo}</Text>
                </View>
                </Pressable>
            )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list:{
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  addButtonText: {
    marginBottom: 8,
    color: '#007AFF',
  },

});

export default TaskScreen;