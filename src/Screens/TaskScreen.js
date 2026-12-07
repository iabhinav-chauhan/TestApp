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
    
  const tap = (id) => navigation.navigate('Task', {id});
  const tap2 = () => navigation.navigate('New Task');

  return (
    
    <View style={styles.container}>
      <Pressable onPress={tap2} style={styles.addButton}>
        <FontAwesomeFreeSolid name="plus" size={14} color="#fff" />
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id.toString()}
       
        renderItem={({item}) => (
          <Pressable onPress={() => tap(item.id)} style={styles.card}>
            <Text style={[styles.taskText, item.completed && styles.taskDone]}>
              {item.todo}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#0d0d0d',
    borderRadius: 20,
  },
  addButtonText: {
    marginLeft: 8,
    color: '#fff',
    fontWeight: '600',
  },
  
  card: {
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
  },
  taskText: {
    fontSize: 15,
    color: '#333',
  },
  taskDone: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
});

export default TaskScreen;