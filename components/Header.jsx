// compoents/Header.jsx
import { Pressable, Text, StyleSheet, View, Image } from 'react-native';

export default function Header({}) {

  return (
      <View style={styles.header}>
        <Pressable>
            <Image 
            source={require('../img/icon_menu.png')} 
            style={styles.icon_menu} 
            />
        </Pressable>
        <Pressable>
            <Image 
            source={require('../img/icon_search.png')} 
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