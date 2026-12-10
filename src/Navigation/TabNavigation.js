import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid/static";
import Screen from '../Screens'
const Tab = createBottomTabNavigator();

const TAB_ICONS = {
    TaskPad: "list-check",
    Completed: "circle-check",
    Profile: "user",
};

const screenOptions = ({ route }) => ({
    tabBarIcon: ({ focused, size }) => (
        <FontAwesomeFreeSolid name={TAB_ICONS[route.name]} size={size} color={focused ? "#0e6f01" : "grey"}/>
    ),
    tabBarActiveTintColor: "#0e6f01",

});

const TabScreen = () =>{

    return (
        <Tab.Navigator screenOptions={screenOptions}>
            <Tab.Screen name="TaskPad" component={Screen.TaskScreen}/>
            <Tab.Screen name="Completed" component={Screen.CompletedScreen}/>
            <Tab.Screen name="Profile" component={Screen.ProfileScreen}/>
        </Tab.Navigator>
    );
}

export default TabScreen;