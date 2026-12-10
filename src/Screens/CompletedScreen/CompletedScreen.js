import {View, Text, FlatList, StyleSheet, Pressable} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {FontAwesomeFreeSolid} from '@react-native-vector-icons/fontawesome-free-solid/static';
import {toggleCompleted, removeTask} from '../../Redux/Slice';
import AppText from '../../Components/AppText';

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
                color={item.completed ? '#0e6f01' : '#999'}
              />
            </Pressable>
            <AppText >{item.todo}</AppText>
            <Pressable onPress={()=>clearTask(item.id)}>
              <FontAwesomeFreeSolid name="trash-can" size={15} color="#999" />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 10,
  },
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#999',
  },
  checkbox: {
    marginRight: 10,
  },
  todos: {
    flex: 1,
  },
});

export default CompletedScreen;
