import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabScreen from "./TabNavigation";
import AddTaskScreen from "../Screens/AddTaskScreen"
import TaskDetailScreen from "../Screens/TaskDetailScreen"
const Stack = createNativeStackNavigator();

const StackScreen = () =>{

    return (
        <Stack.Navigator>
            <Stack.Screen name="Home Tab" component={TabScreen} options={{headerShown: false}}/>
            <Stack.Screen name="New Task" component={AddTaskScreen}/>
            <Stack.Screen name="Task" component={TaskDetailScreen}/>
        </Stack.Navigator>
    );
}

export default StackScreen;