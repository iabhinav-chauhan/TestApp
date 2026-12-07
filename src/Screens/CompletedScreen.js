import {View, Text, FlatList} from 'react-native';
import {useSelector} from 'react-redux';

const CompletedScreen = () => {
  
  const {taskList} = useSelector(state => state.data);

  const completedTasks = taskList.filter(task => task.completed);
  
  return (
    <View style={{flex: 1}}>
      <FlatList
        data={completedTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
            <Text>{item.todo}</Text>
        )}
      />
    </View>
  );
};

export default CompletedScreen;
