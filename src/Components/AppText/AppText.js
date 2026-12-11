import {Text} from 'react-native';

import styles from './style';

const AppText = ({ children, textStyle }) => {
  return (
    <Text style={[styles.taskText,textStyle]}>
      {children}
    </Text>
  );
};



export default AppText;