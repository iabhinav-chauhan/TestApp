import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid/static";

import Screen from '../Screens'
import routes from "./routes";
import colors from '../Constants/customColor'

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
    [routes.TASKPAD]: "list-check",
    [routes.COMPLETE]: "circle-check",
    [routes.PROFILE]: "user",
};

const screenOptions = ({ route }) => ({
    tabBarIcon: ({ focused, size }) => (
        <FontAwesomeFreeSolid name={TAB_ICONS[route.name]} size={size} color={focused ? colors.green : colors.tintgrey}/>
    ),
    tabBarActiveTintColor: colors.green,

});

const TabScreen = () =>{

    return (
        <Tab.Navigator screenOptions={screenOptions}>
            <Tab.Screen name={routes.TASKPAD} component={Screen.TaskScreen}/>
            <Tab.Screen name={routes.COMPLETE} component={Screen.CompletedScreen}/>
            <Tab.Screen name={routes.PROFILE} component={Screen.ProfileScreen}/>
        </Tab.Navigator>
    );
}

export default TabScreen;