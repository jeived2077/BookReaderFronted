import React from "react";
import {Image, Platform, ScrollView, StatusBar, Text, View} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import {useNavigation} from "@react-navigation/native";


const Profile_Page = ({navigation}: {navigation: any}) => {

    return (
        <ScrollView style={{paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0}}>
            <View style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'row',


            }}>
                <Text style={{fontSize: 28, alignItems: 'center'}}>Ваш профиль</Text>
                <Ionicons name="settings" size={30} color="gray" style={{display: 'flex', justifyContent: 'flex-end'}}
                          onPress={() => navigation.navigate("RouterSettings", {
                              screen: "Settings"
                          })}/>
            </View>
            <View style={{flex: 1, alignItems: 'center'}}>

                <Image
                    source={{uri: 'https://w7.pngwing.com/pngs/8/36/png-transparent-man-black-illustration-computer-icons-google-account-user-profile-iconfinder-com-icons-profile-account-profile-world-wide-web.png'}}
                    style={{width: '50%', aspectRatio: 1, borderRadius: 100}}
                />
                <Text style={{fontSize: 28}}>Max Verston</Text>

            </View>

            <View
                style={{
                    flexDirection: 'row',
                    flex: 1,
                    margin: 10,
                }}
            >
                <Text style={{fontSize: 28}}>Персональные данные</Text>


            </View>
            <View>

                <MaterialIcons name="email" size={20} color="#000000"/>
                <Text style={{fontSize: 20}}>Email: maksim.sarckisian@yandex.ru</Text>
            </View>

            <View
                style={{
                    flexDirection: 'row',
                    flex: 1,
                    margin: 10,
                }}
            >
                <Text style={{fontSize: 28}}>Действие</Text>


            </View>
            <Text style={{fontSize: 20}}>Читать офлайн книги</Text>
            <Text style={{fontSize: 20}}>Проверить прогресс чтения плейлиста</Text>
            <Text style={{fontSize: 20}}>Выйти из аккаунта</Text>

        </ScrollView>


    );
}
export default Profile_Page;