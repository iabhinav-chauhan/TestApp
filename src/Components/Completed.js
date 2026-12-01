import React from 'react';
import {View, Text} from 'react-native';
import { useSelector } from 'react-redux';

const Completed = () => {
    
    const {list} = useSelector(state => state.data);
    console.log(list)

    const total = list.todos.length;
    const isCompleted = list.todos.filter(todo => todo.completed).length;
    const isNotCompleted = list.todos.filter(todo => !todo.completed).length;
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

