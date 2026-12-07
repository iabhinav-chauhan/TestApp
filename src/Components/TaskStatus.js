import React from 'react';
import {View, Text} from 'react-native';
import { useSelector } from 'react-redux';

const Completed = () => {
    
    const taskList = useSelector(state => state.data.taskList);

    const total = taskList.length;
    const isCompleted = taskList.filter(todo => todo.completed).length;
    const isNotCompleted = total - isCompleted;
    //   const CompleteCount = selectTodos.filter((todos)=> todos.completed ===true).length;
    //   const IncompleCount = selectTodos.filter((todos)=> todos.completed=== false).length;

  return (
    <View style={{ alignItems: 'center'}}>
        <Text>Total: {total}</Text>
        <Text>Completed: {isCompleted}</Text>
        <Text>Remaining: {isNotCompleted}</Text>
    </View>
  );
}


export default Completed;

