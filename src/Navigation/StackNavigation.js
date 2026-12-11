import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabScreen from "./TabNavigation";
import Screen from '../Screens'
import routes from './routes'
const Stack = createNativeStackNavigator();

const StackScreen = () =>{

    return (
        <Stack.Navigator>
            <Stack.Screen name={routes.HOMETAB} component={TabScreen} options={{headerShown: false}}/>
            <Stack.Screen name={routes.ADDTASK} component={Screen.AddTaskScreen}/>
            <Stack.Screen name={routes.TASK} component={Screen.TaskDetailScreen}/>
        </Stack.Navigator>
    );
}

export default StackScreen;