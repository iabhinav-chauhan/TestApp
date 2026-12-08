import {View, Text, FlatList, StyleSheet} from 'react-native';
import {useSelector} from 'react-redux';

const CompletedScreen = () => {
  
  const {taskList} = useSelector(state => state.data);

  const completedTasks = taskList.filter(task => task.completed);
  
  return (
    <View style={styles.container}>
      <FlatList style={styles.list}
        data={completedTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
            <Text  style = {styles.todos}>{item.todo}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#ffffff',
  },
  todos:{
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 5,
  }
})

export default CompletedScreen;
