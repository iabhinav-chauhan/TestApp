import { StyleSheet } from 'react-native';

import colors from '../../Constants/customColor';

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 5,
    backgroundColor: colors.green,
  },
  text: {
    color: colors.backGroundColor.surface,
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default styles;