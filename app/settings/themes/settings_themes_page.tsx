import {Platform, ScrollView, StatusBar, Text, View} from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import React from "react";

const Settins_Themes_Pages = () => {
    return (
        <ScrollView style={{paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0}}>
            <View>


                <Entypo name="book" size={12} color="#000000"/>
                <Text>СОСИ ХУЙ</Text>
            </View>


        </ScrollView>
    )


}
export default Settins_Themes_Pages;