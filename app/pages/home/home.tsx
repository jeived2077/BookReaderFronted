import React from 'react';
import {Image, Platform, ScrollView, StatusBar, Text, TextInput, View} from 'react-native';
import {Card} from 'react-native-paper';

import EvilIcons from 'react-native-vector-icons/EvilIcons';


const popularBooks = [
    {
        id: 1,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
    {
        id: 2,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
    {
        id: 3,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
    {
        id: 4,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },


]
const myfavorityBooks = [
    {
        id: 1,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
    {
        id: 2,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
    {
        id: 3,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
    {
        id: 4,
        nameBook: 'John',
        author: 'John',
        imageBook: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='


    },
]
const Home_Page = ({}) => {
    return (

        <ScrollView style={{paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0}}>

            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: '#f0f0f0',
                    borderRadius: 25,
                    margin: 10,
                    paddingHorizontal: 10,
                }}
            >

                <EvilIcons name="search" size={30}
                           color="gray"
                           style={{
                               marginRight: 10,
                           }}/>
                <TextInput
                    style={{
                        flex: 1,
                        height: 50,
                        paddingLeft: 0,
                        paddingRight: 10,

                    }}
                    placeholder="Поиск..."
                    placeholderTextColor="gray"
                />
            </View>


            <View
                style={{
                    flexDirection: 'row',
                    flex: 1,
                    margin: 10,
                }}
            >
                <Text style={{fontSize: 28}}>Популярные книги</Text>


            </View>
            <View style={{flex: 1, margin: 10, flexDirection: 'row', gap: 12.5}}>
                <ScrollView horizontal={true}>
                    {popularBooks.map((book, i) => (
                        <Card
                            key={i}
                            style={{
                                width: 212,
                                height: 312,
                                position: 'relative',
                                backgroundColor: 'black',
                                overflow: 'hidden',
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: 'white',
                            }}
                        >
                            <Image
                                style={{
                                    width: 196,
                                    height: 242,
                                    left: 8,
                                    top: 8,
                                    position: 'absolute',
                                    borderRadius: 10
                                }}
                                source={{
                                    uri: book.imageBook,
                                }}
                            />
                            <Card.Content style={{padding: 5, gap: 2.5}}>
                                <Text style={{
                                    left: 20,
                                    top: 270,
                                    position: 'absolute',
                                    justifyContent: 'flex-end',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    color: 'white',
                                    fontSize: 17,
                                    fontFamily: 'Space Grotesk',
                                    fontWeight: '400',
                                    wordWrap: 'break-word',
                                    textShadowOffset: { width: 0, height: 2 },
                                    textShadowRadius: 1,
                                    textShadowColor: 'rgba(0, 0, 0, 0.25)'
                                }}>{book.nameBook}</Text>
                                <Text style={{
                                    left: 20,
                                    top: 20,
                                    position: 'absolute',
                                    color: 'white',
                                    fontSize: 19,
                                    fontFamily: 'Space Grotesk',
                                    fontWeight: '600',

                                }}>{book.author}</Text>
                            </Card.Content>
                        </Card>
                    ))}
                </ScrollView>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    flex: 1,
                    margin: 10,
                }}
            >

                <Text style={{fontSize: 28}}>Избранные книги</Text>
            </View>
            <View style={{flex: 1, margin: 10, flexDirection: 'row', gap: 12.5}}>
                <ScrollView horizontal={true}>
                    {myfavorityBooks.map((book, i) => (
                        <Card
                            key={i}
                            style={{
                                width: 212,
                                height: 312,
                                position: 'relative',
                                backgroundColor: 'black',
                                overflow: 'hidden',
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: 'white',
                            }}
                        >
                            <Image
                                style={{
                                    width: 196,
                                    height: 242,
                                    left: 8,
                                    top: 8,
                                    position: 'absolute',
                                    borderRadius: 10
                                }}
                                source={{
                                    uri: book.imageBook,
                                }}
                            />
                            <Card.Content style={{padding: 5, gap: 2.5}}>
                                <Text style={{
                                    left: 20,
                                    top: 270,
                                    position: 'absolute',
                                    justifyContent: 'flex-end',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    color: 'white',
                                    fontSize: 17,
                                    fontFamily: 'Space Grotesk',
                                    fontWeight: '400',
                                    wordWrap: 'break-word',
                                    textShadowOffset: { width: 0, height: 2 },
                                    textShadowRadius: 1,
                                    textShadowColor: 'rgba(0, 0, 0, 0.25)'
                                }}>{book.nameBook}</Text>
                                <Text style={{
                                    left: 20,
                                    top: 20,
                                    position: 'absolute',
                                    color: 'white',
                                    fontSize: 19,
                                    fontFamily: 'Space Grotesk',
                                    fontWeight: '600',

                                }}>{book.author}</Text>
                            </Card.Content>
                        </Card>
                    ))}
                </ScrollView>
            </View>

        </ScrollView>


    );
};


export default Home_Page;