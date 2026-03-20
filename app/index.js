// index.jsx
import React from 'react';
import { FlatList,StyleSheet, Text, View } from "react-native";
import { Stack } from 'expo-router';
import PopularItem from '../components/PopularItem';
import NewestItem from '../components/NewestItem';
import Header from '../components/Header';
import Tab from '../components/Tab';
// import { StatusBar } from 'expo-status-bar';

const PopularBooks = [
  {
  id: '1',
  cover: require('../img/img_book_fashinopolis.png'),
  name: 'Fashionopolis',
  author: 'Dana Thomas',
  star: 4,
  content:'A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.',
  dollar:'46.99',
  },
  {
  id: '2',
  cover: require('../img/img_book_chanel.png'),
  name: 'Chanel',
  author: 'Patrick Mauriès',
  star: 4,
  content:'A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.',
  dollar:'46.99',
  },
  {
  id: '3',
  cover: require('../img/img_book_calligraphy.png'),
  name: 'Challigraphy',
  author: 'June & Lucy',
  star: 4,
  content:'A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.',
  dollar:'46.99',
  },
]

const NewestBooks = [
  {
    id: '1',
    cover: require('../img/img_book_ysl.png'),
    name: 'Yves Saint Laurent',
    author: 'Suzy Menkes ',
    star: 4,
    content:'A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.',
    dollar:'46.99',
  },
   {
    id: '2',
    cover: require('../img/img_book_tbos.png'),
    name: 'The Book of Signs',
    author: 'Rudolf Koch ',
    star: 3,
    content:'A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.',
    dollar:'46.99',
  },
   {
    id: '3',
    cover: require('../img/img_book_stitchedup.png'),
    name: 'Stitched Up',
    author: 'Tansy E. Hoskins',
    star: 3,
    content:'A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.',
    dollar:'46.99',
  },
]

export default function BookListScreen() {

  // FlatList 的 renderItem 函數
  const renderPopularBookItem = ({ item }) => {
    return <PopularItem PopularBooks={item} />;
  };

  const renderNewestBookItem = ({ item }) => {
    return <NewestItem NewestBooks={item} />;
  };

  return (

    <View style={styles.container}>
      {/* <StatusBar style="auto"/> */}
    <Header></Header>

      <Stack.Screen 
        options={{ 
          title: `Popular Books`,
        }} 
      />      
      <Text style={styles.PopularBooks}>Popular Books</Text>
      <View style={{ height: 272 }}>
      <FlatList
        data={PopularBooks}
        renderItem={renderPopularBookItem}
        keyExtractor={(item) => item.id}
        horizontal={true} // ⭐ 重點：橫向
        showsHorizontalScrollIndicator={false} // 可選：隱藏滾動條
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      </View>

      <Text style={styles.Newest}>Newest</Text>
      <View >
      <FlatList
        data={NewestBooks}
        renderItem={renderNewestBookItem}
        keyExtractor={(item) => item.id}
        horizontal={true} // ⭐ 重點：橫向
        showsHorizontalScrollIndicator={false} // 可選：隱藏滾動條
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      </View>
      <Tab></Tab>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  PopularBooks:{
    textAlign: 'left',
    fontSize: 24,
    fontWeight: 500,
    marginTop: 8 + 56 + 32,
    marginBottom: 16,
  },
  Newest:{
    textAlign: 'left',
    fontSize: 24,
    fontWeight: 500,
    marginTop: 16 ,
    marginBottom: 16,
  }
});
