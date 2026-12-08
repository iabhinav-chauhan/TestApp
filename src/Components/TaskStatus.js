import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import { useSelector } from 'react-redux';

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

const styles = StyleSheet.create({
  container:{
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  total:{
    flex: 1,
    margin: 10,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical:10
  },
  totalText:{
    fontWeight: 'bold',
    fontSize: 30
  },
  completed:{
    flex: 1,
    margin: 10,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical:10
  },
  completedText:{
    color: 'green',
    fontWeight: 'bold',
    fontSize: 30
  },
  incomplete:{
    flex: 1,
    margin: 10,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical:10
  },
  incompletedText:{
    color: 'orange',
    fontWeight: 'bold',
    fontSize: 30
  },
})


export default Completed;

