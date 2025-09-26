import React from 'react';

import {NavigationContainer} from "@react-navigation/native";
import BottomNavigation from "./navBar/BottomNavigation";
import SettingsStack from "./Route/RouteStack";



export default function App() {
    return (
        <NavigationContainer>
            <BottomNavigation/>

        </NavigationContainer>
    );
}