import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from "../pages/home/home";
import AntDesign from '@expo/vector-icons/AntDesign'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import Profile_page from "@/app/pages/profile/profile_page";
import SettingsStack from "@/app/Route/RouteStack";

const Tab = createBottomTabNavigator();
const Home_Page = () => {
    return <Home/>;
};



const BottomNavigation = () => {

    return (


        <Tab.Navigator screenOptions={{
            tabBarStyle: {
                borderTopLeftRadius: 15,
                borderTopRightRadius: 15,
                borderBottomLeftRadius: 15,
                borderBottomRightRadius: 15,
                left: 20,
                right: 20,
                bottom: 25,
                height: 90,
                elevation: 0,
                backgroundColor: '#fffffff',
                position: 'absolute'
            }

        }}


        >
            <Tab.Screen name="Home" component={Home_Page} options={{
                headerShown: false, tabBarLabel: 'Главная страница',
                tabBarStyle: {},


                tabBarIcon: () => {
                    return (
                        <AntDesign name="home"/>


                    )
                }

            }}/>
            <Tab.Screen name="Profile" component={Profile_page}
                        options={{
                            headerShown: false, tabBarLabel: 'Мой профиль', tabBarIcon: () => {
                                return (
                                    <MaterialIcons name="account-circle"/>


                                )
                            }


                        }}/>
            <Tab.Screen name="RouterSettings" component={SettingsStack} options={{
                tabBarButton: () => null,
                headerShown: false,
            }}/>
        </Tab.Navigator>


    );


}

export default BottomNavigation