import React, {useEffect} from 'react';
import { StyleSheet, Text, View, Pressable,FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid/static';
import { useDispatch, useSelector } from 'react-redux';
import {fetchData} from '../Redux/Slice';

const TaskScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {list, loading, error} = useSelector((state)=>state.data);

  useEffect(()=>{
        dispatch(fetchData());
    },[]);
    // console.log(list);
  const tap = (id) => navigation.navigate('Task', {id});
  const tap2 = () => navigation.navigate('New Task');

  return (
    
    <View>
      <Pressable onPress={tap2} style={styles.addButton} >
        <FontAwesomeFreeSolid name="plus" size={16} color="#007AFF" />
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>
      <FlatList
        data={list.todos}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>(
                <Pressable onPress={()=>tap(item.id)}>
                <View>
                  <Text>{item.id}</Text>
                  <Text>{item.todo}</Text>
                  <Text>{item.userId}</Text>
                </View>
                </Pressable>
            )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  addButtonText: {
    marginLeft: 8,
    color: '#007AFF',
  },
});

export default TaskScreen;