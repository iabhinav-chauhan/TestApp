import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid/static";
import TaskScreen from "../Screens/TaskScreen";
import ProfileScreen from "../Screens/ProfileScreen";
import CompletedScreen from "../Screens/CompletedScreen";

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
    TaskPad: "list-check",
    Completed: "circle-check",
    Profile: "user",
};

const screenOptions = ({ route }) => ({
    tabBarIcon: ({ color, size }) => (
        <FontAwesomeFreeSolid name={TAB_ICONS[route.name]} size={size} color={color} />
    ),
});

const TabScreen = () =>{

    return (
        <Tab.Navigator screenOptions={screenOptions}>
            <Tab.Screen name="TaskPad" component={TaskScreen}/>
            <Tab.Screen name="Completed" component={CompletedScreen}/>
            <Tab.Screen name="Profile" component={ProfileScreen}/>
        </Tab.Navigator>
    );
}

export default TabScreen;