import {Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import Entypo from '@expo/vector-icons/Entypo'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import React from "react";
import Ionicons from '@expo/vector-icons/Ionicons'

const Settings_pages = ({navigation}: { navigation: any }) => {


    return (
        <ScrollView style={{paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0}}>

            <View style={styles.content}>


                <Entypo name="book" size={12} color="#000000" style={{
                    width: 8,
                    height: 13,
                    left: 341,
                    top: 28,
                    position: 'absolute',
                    transform: 'rotate(-180deg)',
                    transformOrigin: 'top left',
                    backgroundColor: '#B0B0B0'
                }}/>


                <Text style={styles.title}>Очистка оффлайн книг</Text>


                <Entypo
                    name="chevron-right"
                    size={16}
                    color="#B0B0B0"
                    style={styles.arrowIcon}
                />
            </View>

            <View style={styles.content}>


                <Entypo name="book" size={12} color="#000000" style={{
                    width: 8,
                    height: 13,
                    left: 341,
                    top: 28,
                    position: 'absolute',
                    transform: 'rotate(-180deg)',
                    transformOrigin: 'top left',
                    backgroundColor: '#B0B0B0'
                }}/>
                <Text style={styles.title}>Изменить email</Text>
                <Entypo
                    name="chevron-right"
                    size={16}
                    color="#B0B0B0"
                    style={styles.arrowIcon}
                />
            </View>
            <View>
                <TouchableOpacity onPress={() => navigation.navigate("RouterSettings", {
                    screen: "Settings_Pages_Theme"
                })}>


                    <MaterialCommunityIcons name="theme-light-dark" size={12} color="#000000"/>
                    <Text>Тема приложения</Text>
                </TouchableOpacity>
            </View>
            <View>


                <Ionicons name="notifications" size={12} color="#000000"/>
                <Text>Уведомление</Text>
            </View>


        </ScrollView>
    )


}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 45,
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    title: {

        color: '#5C5C5C',
        fontSize: 12,
        fontFamily: 'Inter',
        fontWeight: '400',
        marginLeft: 15,
        flex: 1,
    },
    arrowIcon: {

        position: 'absolute',
        right: 0,

    },
    divider: {
        position: 'absolute',
        bottom: 0,
        left: 1,
        right: 1,
        height: 1,
        backgroundColor: '#E9E9E9',
    }
});
export default Settings_pages;