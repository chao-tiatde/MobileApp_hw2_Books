// components/DetailHeader.jsx
import { Pressable, StyleSheet, View, Image } from 'react-native';
import { useRouter } from 'expo-router'; // 1. 導入 useRouter

export default function DetailHeader() {
  const router = useRouter(); // 2. 初始化 router

  return (
    <View style={styles.header}>
      {/* 3. 在返回按鈕加上 onPress */}
      <Pressable onPress={() => router.back()}>
        <Image 
          source={require('../img/icon_back.png')} 
          style={styles.icon_menu} 
        />
      </Pressable>
      
      <Pressable>
        <Image 
          source={require('../img/icon_bookmark.png')} 
          style={styles.icon_search} 
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 32,
    left: 8, 
    right: 8,         
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 12, 
    height: 56,
    backgroundColor: '#ffffff',
    zIndex: 1000,
  
  },
  icon_menu: {
    width: 24,
    height: 24,
  },
  icon_search: {
    width: 24,
    height: 24,
  },
});