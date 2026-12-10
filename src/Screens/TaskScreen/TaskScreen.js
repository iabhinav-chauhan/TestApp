import React, {useEffect} from 'react';
import { StyleSheet, Text, View, Pressable,FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid/static';
import { useDispatch, useSelector } from 'react-redux';
import {fetchData, toggleCompleted, removeTask} from '../../Redux/Slice';
import AppText from '../../Components/AppText/index';
import routes from '../../Navigation/routes';

const TaskScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {taskList} = useSelector(state =>state.data);

  const clearTask = (id) => {
    dispatch(removeTask(id));
  };

  useEffect(()=>{
        dispatch(fetchData());
    },[]);
    
  const tap = (id) => navigation.navigate(routes.TASK, {id});
  const tap2 = () => navigation.navigate(routes.ADDTASK);

  return (
    
    <View style={styles.container}>
      
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id.toString()}
       
        renderItem={({item}) => (
          <Pressable onPress={() => tap(item.id)} style={[styles.card, styles.row]}>
            <Pressable
              style={styles.checkbox}
              onPress={() => dispatch(toggleCompleted(item.id))}>
              <FontAwesomeFreeSolid
                name={item.completed ? 'square-check' : 'square'}
                size={20}
                color={item.completed ? '#0e6f01': '#999'}
              />
            </Pressable>
            <AppText textStyle={item?.completed && styles.taskDone}>
              {item.todo}
            </AppText>
            <Pressable
              style={styles.deleteButton}
              onPress={() => clearTask(item.id)}>
              <FontAwesomeFreeSolid name="trash-can" size={15} color="#999" />
            </Pressable>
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
    padding:10,
  },
  addButton: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: 15,
    paddingVertical: 15,
    backgroundColor: '#0e6f01',
    borderRadius: 30,
    position: 'absolute',
    width: 50,
    height: 50,
    bottom: 20,
  },  
  card: {
    width:'100%',
    marginTop: 15,
    flexDirection:'row',
    justifyContent:'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#999',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    marginRight: 10,
    
  },
  taskDone:{
    color: "blue",
    textDecorationLine: "line-through",
    textDecorationStyle: "Solid"
  },
  deleteButton: {
    marginLeft: 10,
  },
});

export default TaskScreen;