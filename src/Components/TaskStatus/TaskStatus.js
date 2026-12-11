import React from 'react';
import {View, Text} from 'react-native';
import { useSelector } from 'react-redux';

import styles from './style';

const Completed = () => {
    
    const taskList = useSelector(state => state.data.taskList);

    const total = taskList.length;
    const isCompleted = taskList.filter(todo => todo.completed).length;
    const isNotCompleted = total - isCompleted;

  return (
    <View style={styles.container}>
      <View style={styles.total}>
        <Text style={styles.totalText}>{total}</Text>
        <Text>Total</Text>
      </View>
      <View style={styles.completed}>
        <Text style={styles.completedText}>{isCompleted}</Text>
        <Text>Completed</Text>
      </View>
      <View style={styles.incomplete}>
        <Text style={styles.incompletedText}>{isNotCompleted}</Text>
        <Text>Remaining</Text>
      </View>
    </View>
  );
}

export default Completed;

