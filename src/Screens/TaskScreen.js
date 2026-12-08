import React, {useEffect} from 'react';
import { StyleSheet, Text, View, Pressable,FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid/static';
import { useDispatch, useSelector } from 'react-redux';
import {fetchData, toggleCompleted} from '../Redux/Slice';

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
      
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id.toString()}
       
        renderItem={({item}) => (
          <Pressable onPress={() => tap(item.id)} style={[styles.card, styles.row]}>
            <Text
              style={styles.checkbox}
              onPress={() => dispatch(toggleCompleted(item.id))}>
              {item.completed ? '☑' : '☐'}
            </Text>
            <Text style={[styles.taskText, item.completed && styles.taskDone]}>
              {item.todo}
            </Text>
          </Pressable>
        )}
      />
      <Pressable onPress={tap2} style={styles.addButton}>
        <FontAwesomeFreeSolid name="plus" size={14} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  addButton: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: 15,
    paddingVertical: 15,
    backgroundColor: '#2377d7',
    borderRadius: 30,
    position: 'absolute',
    width: 50,
    height: 50,
    bottom: 20,
  },  
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    fontSize: 20,
    marginRight: 10,
  },
  taskText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  taskDone: {
    color: '#999',
    textDecorationLine: 'line-through',
    fontSize: 15,
  },
});

export default TaskScreen;