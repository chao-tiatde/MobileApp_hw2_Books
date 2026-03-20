// compoents/PopularItem.jsx
import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { useRouter } from 'expo-router';


export default function NewestItem({ NewestBooks }) {
  
  const router = useRouter();

  // 星星
  const starFilled = require('../img/icon_star_filled.png');
  const starEmpty = require('../img/icon_star_empty.png');
  const renderStars = () => {
  let stars = [];

  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Image
        key={i}
        style={styles.star}
        source={i <= NewestBooks.star ? starFilled : starEmpty}
      />
    );
  }
  return stars;
};

  return (
    
    <Pressable 
    onPress={()=>{
                router.push({
                    pathname : `/book/${NewestBooks.id}1`,
                    params: { 
                      name : NewestBooks.name, 
                      cover : NewestBooks.cover, 
                      author : NewestBooks.author, 
                      star:NewestBooks.star,
                      content: NewestBooks.content, 
                      dollar: NewestBooks.dollar,
                    } 
                })
            }}
    >
      <View style={styles.content}>

        {/* 封面 */}
        <Image 
        style={styles.cover}
        source={NewestBooks.cover}>
        </Image>

        {/* 星星 */}
        <View style={styles.starContainer}>
          {renderStars()}
        </View>

        {/* 書名 */}
        <Text style={styles.name} numberOfLines={1}>
          {NewestBooks.name}
        </Text>

        {/* 作者 */}
        <Text style={styles.author} numberOfLines={1}>
          {NewestBooks.author}
        </Text>

      </View>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  content: {
    marginRight: 16,
  },
  
  cover: {
    width: 140,
    height: 200,
  },
  starContainer: {
    flexDirection: 'row',
    marginTop: 16,
  },
  star: {
    width: 14,
    height: 14,
    marginRight: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 500,
    marginTop: 8,
  },
  author: {
    fontSize: 12,
    fontWeight: 500,
    color: '#666666',
    marginTop: 8,
  },
});