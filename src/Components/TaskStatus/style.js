import { StyleSheet } from 'react-native';

import colors from '../../Constants/customColor';

const styles = StyleSheet.create({
  container:{
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  total:{
    flex: 1,
    margin: 10,
    alignItems: 'center',
    backgroundColor: colors.backGroundColor.profileTextCard,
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
    backgroundColor: colors.backGroundColor.profileTextCard,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical:10
  },
  completedText:{
    color: colors.green,
    fontWeight: 'bold',
    fontSize: 30
  },
  incomplete:{
    flex: 1,
    margin: 10,
    alignItems: 'center',
    backgroundColor: colors.backGroundColor.profileTextCard,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical:10
  },
  incompletedText:{
    color: colors.textColor.profileText,
    fontWeight: 'bold',
    fontSize: 30
  },
})

export default styles;