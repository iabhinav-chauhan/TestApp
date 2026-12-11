import { StyleSheet } from "react-native";

import colors from '../../Constants/customColor'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backGroundColor.surface,
    padding: 10,
  },
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.tintgrey,
  },
  checkbox: {
    marginRight: 10,
  },
  todos: {
    flex: 1,
  },
});

export default styles;