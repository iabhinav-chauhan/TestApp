import {View, Text, FlatList, Pressable} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {FontAwesomeFreeSolid} from '@react-native-vector-icons/fontawesome-free-solid/static';

import {toggleCompleted, removeTask} from '../../Redux/Slice';
import AppText from '../../Components/AppText';
import colors from '../../Constants/customColor';
import styles from './style';

const CompletedScreen = () => {
  const dispatch = useDispatch();
  const {taskList} = useSelector(state => state.data);

  const clearTask = (id) => {
      dispatch(removeTask(id));
    };

  const completedTasks = taskList.filter(task => task.completed);

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={completedTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.row}>
            <Pressable
              style={styles.checkbox}
              onPress={() => dispatch(toggleCompleted(item.id))}>
              <FontAwesomeFreeSolid
                name={item.completed ? 'square-check' : 'square'}
                size={20}
                color={item.completed ? colors.green : colors.tintgrey}
              />
            </Pressable>
            <AppText >{item.todo}</AppText>

            <Pressable onPress={()=>clearTask(item.id)}>
              <FontAwesomeFreeSolid name="trash-can" size={15} color={colors.tintgrey} />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

export default CompletedScreen;
