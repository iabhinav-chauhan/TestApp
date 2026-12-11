import { StyleSheet } from "react-native";

import colors from '../../Constants/customColor'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backGroundColor.surface,
    padding:10,
  },
  counts:{
    flexDirection:'row',
    justifyContent:'space-around'
  },
  taskProgress:{
    flexDirection: 'row',
    justifyContent:'space-between',
  },
  addButton: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: 15,
    paddingVertical: 15,
    backgroundColor: colors.green,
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
    borderBottomColor: colors.tintgrey,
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

export default styles;