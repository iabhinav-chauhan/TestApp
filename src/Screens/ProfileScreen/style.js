import { StyleSheet } from "react-native";

import colors from '../../Constants/customColor'

const styles = StyleSheet.create({
  container:{
    flex: 1,  
    alignItems:'center',
    backgroundColor: colors.backGroundColor.surface,
  },
  card:{
    margin: 15,
    padding:12,
    alignItems: 'center',
    backgroundColor: colors.backGroundColor.profileCard,
    borderRadius: 20,
    paddingHorizontal: 150,
    paddingVertical:50
  },
  cardUser:{
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  name:{
    fontWeight: 'bold',
    fontSize: 20,
  },
  username:{
    fontWeight: 'bold',
    fontSize: 15,
  },
  contactParent:{
    padding:20
  },
  contact:{
    width:'100%',
    marginTop: 15,
    flexDirection:'row',
    justifyContent:'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.tintgrey,
  },
  text:{
    fontSize:15,
    margin: 12
  },
  textdata:{
    fontWeight: 'bold',
    fontSize:15,
    margin: 12
  }

})

export default styles;