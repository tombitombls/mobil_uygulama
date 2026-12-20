// src/screens/CharacterDetailScreen.js
// GEÇİCİ: id'nin doğru geldiğini gösterir. 8. commit'te stat barları ve buton gelecek.

import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';
import { useData } from '../context/DataContext';

// route: ekrana gönderilen parametreleri taşıyan prop
export default function CharacterDetailScreen({ route }) {
  const { id } = route.params;             // Listeden gelen id
  const { getCharacterById } = useData();
  const character = getCharacterById(id);  // Eldeki veriden bul, yeni istek yok

  return (
    <View style={styles.container}>
      {/* ?. : karakter bulunamazsa hata vermek yerine boş bırakır */}
      <Text style={styles.text}>{character?.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: COLORS.text, fontSize: 22, fontWeight: 'bold' },
});