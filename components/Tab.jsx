// compoents/Tab.jsx
import { Pressable, Text, StyleSheet, View, Image } from 'react-native';

export default function Tab({}) {

  return (
      <View style={styles.tab}>
        <Pressable style={styles.pressable}>
            <Image 
            source={require('../img/icon_home_actived.png')} 
            style={styles.home} 
            />
            <Text style={styles.texthome} >Home</Text>
        </Pressable>
        <Pressable style={styles.pressable}>
            <Image 
            source={require('../img/icon_nav_bookmark.png')} 
            style={styles.wishlist} 
            />
            <Text style={styles.textwishlist} >Wishlist</Text>
        </Pressable>
        <Pressable style={styles.pressable}>
            <Image 
            source={require('../img/icon_mybook.png')} 
            style={styles.mybooks} 
            />
            <Text style={styles.textmybooks} >My books</Text>
        </Pressable>
      </View>
  );
}

const styles = StyleSheet.create({
  tab: {
    position: 'absolute',
    bottom: 42,
    
    left: 0, 
    right: 0,

    flexDirection: 'row',
    justifyContent: 'space-around', 
    alignItems: 'center',       
    height: 56,
    backgroundColor: '#ffffff',

    zIndex: 1000, 
    borderTopWidth: 1,                  // 5. 加上一条极细的上边框
    borderTopColor: '#EEEEEE',             // 6. 使用浅灰色模拟阴影
    elevation: 0,
  },
  pressable:{
    alignItems: 'center',
  },
  home:{
    width: 24,
    height: 24,
  },
  texthome:{
    marginTop: 0,
    fontSize:12,
    fontWeight:500,
    color:'#5500EE',
  },
  wishlist:{
    width: 24,
    height: 24,
  },
  textwishlist:{
    marginTop: 0,
    fontSize:12,
    fontWeight:400,
    color:'#666666',
  },
  mybooks:{
    width: 24,
    height: 24,
  },
  textmybooks:{
    marginTop: 0,
    fontSize:12,
    fontWeight:400,
    color:'#666666',
  },
});