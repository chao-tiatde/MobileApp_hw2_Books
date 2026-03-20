import { Image, View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import DetailHeader from '../../components/DetailHeader';
import Tab from '../../components/Tab';

export default function BookDetail1() {
  // 從 params 獲取資料
  const { name, cover, author, star, content, dollar } = useLocalSearchParams();
  
  // 星星圖片資源
  const starFilled = require('../../img/icon_star_filled.png');
  const starEmpty = require('../../img/icon_star_empty.png');

  const renderStars = () => {
    let stars = [];
    const rating = parseInt(star) || 0; 
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Image
          key={i}
          style={styles.starIcon}
          source={i <= rating ? starFilled : starEmpty}
        />
      );
    }
    return stars;
  };
  
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
      <DetailHeader />
      <Stack.Screen options={{ title: name }} />

      <Image style={styles.detailImage} source={cover} />
      
      <View style={styles.infoSection}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.author}>{author}</Text>
        
        
        {/* ⭐ 只有當有 star 時才顯示星星列 */}
        {star && (
          <View style={styles.starRow}>
            <View style={styles.starContainer}>{renderStars()}</View>
            <Text style={styles.ratingText}>{star}.0<Text style={styles.ratingTextf}> / 5.0</Text></Text>
          </View>
        )}

        {/* ⭐ 只有當有 content 時才顯示簡介 */}
        {content && <Text style={styles.description}>{content}</Text>}
    
         {/* ⭐ 只有當有 dollar 時才顯示購買按鈕 */}
        {dollar && (
          <Pressable style={styles.buyButton}>
            <Text style={styles.buyButtonText}>BUY NOW FOR ${dollar}</Text>
          </Pressable>
        )}
      </View>
    </ScrollView>
    <Tab></Tab>
    </View>
    
    
    
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center', // 封面圖片通常還是置中比較好看
    paddingBottom: 40,
  },
  detailImage: {
    width: 210,
    height: 300,
    marginTop: 96,
    borderRadius: 8,
  },
  infoSection: {
    width: '100%',
    paddingHorizontal: 20,
    alignItems: 'center', 
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 28,
    textAlign: 'left',
  },
  author: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  starContainer: {
    flexDirection: 'row',
    marginRight: 8,
  },
  starIcon: {
    width: 14,
    height: 14,
    marginRight: 2,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: 400,
  },
  ratingTextf:{
    fontSize: 14,
    fontWeight: 400,
    color: '#666666',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#131313',
    marginTop: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buyButton: {
    backgroundColor: '#6200EE',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginTop: 28,
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 500,
  },
});