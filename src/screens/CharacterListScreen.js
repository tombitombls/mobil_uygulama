// src/screens/CharacterListScreen.js
// GEÇİCİ: Sadece navigasyonu denemek için. 6. commit'te FlatList, arama ve filtre gelecek.

import { StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import { SPACING } from '../constants/theme';

export default function CharacterListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Detail ekranına params ile YALNIZCA id gönderiyoruz */}
      <AppButton
        title="1 numaralı karakteri aç"
        onPress={() => navigation.navigate('Detail', { id: 1 })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: SPACING.lg },
});