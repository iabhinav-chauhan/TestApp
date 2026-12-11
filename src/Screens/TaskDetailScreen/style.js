import { StyleSheet } from "react-native";

import colors from '../../Constants/customColor'

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: colors.backGroundColor.surface,
    padding: 10
  },
  todos:{
    fontWeight: 'bold',
    fontSize: 30,
  },
  text:{
    color: colors.tintgrey,
    fontSize: 15,
    margin: 10,
  },
  textData:{
    fontWeight: 'bold',
    fontSize: 15,
    margin: 10
  },
  row: {
    flexDirection:'row',
    justifyContent:'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.tintgrey,
  },
  buttonContainer:{
    padding: 15,
    marginTop: 'auto'
  },
  button:{
    marginVertical: 6,
    borderRadius: 10,
  }

})

export default styles;