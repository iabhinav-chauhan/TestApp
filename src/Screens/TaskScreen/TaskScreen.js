import React, {useState, useEffect} from 'react';
import { Text, View, Pressable,FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid/static';
import { useDispatch, useSelector } from 'react-redux';
import ProgressBar from 'react-native-progress/Bar'

import {fetchData, toggleCompleted, removeTask} from '../../Redux/Slice';
import AppText from '../../Components/AppText/index';
import routes from '../../Navigation/routes';
import colors from '../../Constants/customColor';
import styles from './style'

const TaskScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('all');

  const {taskList} = useSelector(state =>state.data);

  const total = taskList.length;
  const done = taskList.filter(item=>item.completed).length;
  const progress = total ? done / total : 0 ; // 0 to 1, safe when there are no tasks
  const donePercent = progress * 100;

  const filterList = taskList.filter(item=>{
    if(filter === 'done'){
      return item.completed;
    }else if(filter === 'remaining'){
      return !item.completed;
    }else{
    return true;
    }
  });

  const clearTask = (id) => {
    dispatch(removeTask(id));
  };

  useEffect(()=>{
        dispatch(fetchData());
    },[]);
    
  const AboutTask = (id) => navigation.navigate(routes.TASK, {id});
  const CreateTask = () => navigation.navigate(routes.ADDTASK);

  return (
    
    <View style={styles.container}>
      <View style={styles.taskProgress}>
        <Text>{done} of {total} done</Text>
        <Text>{donePercent}%</Text>
      </View>
      
      <ProgressBar
        progress={progress}
        width={null} //null to use automatic flexbox sizing.
        height={10}
        borderRadius={5}
        borderWidth={0}
        color={colors.green}
        unfilledColor={colors.tintgrey}
        marginVertical={5}
      />

      <View style={styles.counts}>
        <Pressable onPress={()=> setFilter('all')}>
          <Text>All</Text>
        </Pressable>

        <Pressable onPress={()=> setFilter('done')}>
          <Text>Done</Text>
        </Pressable>

        <Pressable onPress={()=> setFilter('remaining')}>
          <Text>Active</Text>
        </Pressable>
      </View>

      <FlatList
        data={filterList}
        keyExtractor={(item) => item.id.toString()}
       
        renderItem={({item}) => (
          <Pressable onPress={() => AboutTask(item.id)} style={[styles.card, styles.row]}>

            <Pressable
              style={styles.checkbox}
              onPress={() => dispatch(toggleCompleted(item.id))}>
              <FontAwesomeFreeSolid
                name={item.completed ? 'square-check' : 'square'}
                size={20}
                color={item.completed ? colors.green : colors.tintgrey}
              />
            </Pressable>

            <AppText textStyle={item?.completed && styles.taskDone}>
              {item.todo}
            </AppText>

            <Pressable
              style={styles.deleteButton}
              onPress={() => clearTask(item.id)}>
              <FontAwesomeFreeSolid name="trash-can" size={15} color={colors.tintgrey} />
            </Pressable>
          </Pressable>
        )}
      />

      <Pressable onPress={CreateTask} style={styles.addButton}>
        <FontAwesomeFreeSolid name="plus" size={14} color={colors.backGroundColor.surface} />
      </Pressable>

    </View>
  );
}

export default TaskScreen;