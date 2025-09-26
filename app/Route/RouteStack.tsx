import Settins_Themes_Pages from "@/app/settings/themes/settings_themes_page";
import Settings_page from "@/app/settings/settings_page";
import Profile_Page from "@/app/pages/profile/profile_page";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {enableScreens} from "react-native-screens";

enableScreens()
const Stack = createNativeStackNavigator();



const Settings_Pages_Theme = () => {
    return <Settins_Themes_Pages/>;
}


const SettingsStack = () => {
    return (


        <Stack.Navigator  screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Profile_Pages" component={Profile_Page}/>
            <Stack.Screen name="Settings" component={Settings_page}/>
            <Stack.Screen name="Settngs_Themes" component={Settins_Themes_Pages}/>
        </Stack.Navigator>
    );


}


/*
const BookDetails_Pages = () => {
    return <Book_Details_Pages/>;
}


const AuthorDetail_Book_Pages = () => {
    return <Author_Detail_Book/>;
}


function HomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={Home_Page}/>
            <Stack.Screen name="Details_Books" component={BookDetails_Pages}/>
            <Stack.Screen name="Details_Authoors" component={AuthorDetail_Book_Pages}/>
        </Stack.Navigator>
    );
}
*/
export default SettingsStack;


