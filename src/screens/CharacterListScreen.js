// src/screens/CharacterListScreen.js
// Karakter listesi: arama kutusu + rol butonları + FlatList.

import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import CharacterCard from '../components/CharacterCard';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { useTeam } from '../context/TeamContext';

const ALL_ROLES = 'Tümü'; // Filtre kapalıyken seçili olan buton

export default function CharacterListScreen({ navigation }) {
  const { characters, loading, error } = useData();
    const { isInTeam } = useTeam(); // Karakter takımda mı diye sormak için

  const [search, setSearch] = useState('');                    // Arama kutusundaki yazı
  const [selectedRole, setSelectedRole] = useState(ALL_ROLES); // Seçili rol

  // Veri gelene kadar yükleniyor göstergesi
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.message}>Yükleniyor...</Text>
      </View>
    );
  }

  // Hata olduysa hata mesajı
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Karakterler yüklenemedi</Text>
        <Text style={styles.message}>{error}</Text>
      </View>
    );
  }

  // Rol butonlarını elle yazmıyoruz, veriden çıkarıyoruz.
  // map: her karakterin rolünü alır, Set: tekrar edenleri siler, ...: diziye açar
  const roles = [ALL_ROLES, ...new Set(characters.map((c) => c.role))];

  // trim: baştaki/sondaki boşlukları siler, toLowerCase: büyük/küçük harf farkını kaldırır
  const searchText = search.trim().toLowerCase();

  // filter: iki koşulu da sağlayan karakterleri bırakır
  const filteredCharacters = characters.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchText);
    const matchesRole = selectedRole === ALL_ROLES || c.role === selectedRole;
    return matchesSearch && matchesRole; // && : arama VE rol birlikte çalışır
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Karakter ara..."
        placeholderTextColor={COLORS.textMuted}
        value={search}
        onChangeText={setSearch} // Her harfte search güncellenir, liste yeniden süzülür
        autoCorrect={false}
      />

      <View>
        {/* horizontal: butonlar yana doğru kaydırılır */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.roles}
        >
          {roles.map((role) => {
            const isSelected = role === selectedRole;
            return (
              <Pressable
                key={role}
                onPress={() => setSelectedRole(role)}
                style={[styles.roleButton, isSelected && styles.roleButtonSelected]}
              >
                <Text style={[styles.roleText, isSelected && styles.roleTextSelected]}>
                  {role}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredCharacters}                // Gösterilecek dizi
        keyExtractor={(item) => String(item.id)} // Her satırın benzersiz anahtarı (yazı olmalı)
        renderItem={({ item }) => (              // Her karakter için bir kart çiz
          <CharacterCard
                      inTeam={isInTeam(item.id)}
            character={item}
            onPress={() => navigation.navigate('Detail', { id: item.id })} // Yalnızca id
          />
        )}
        ListEmptyComponent={<Text style={styles.message}>Karakter bulunamadı</Text>}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled" // Klavye açıkken karta ilk dokunuş çalışsın
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.lg },
  message: { color: COLORS.textMuted, fontSize: 16, textAlign: 'center', marginTop: SPACING.md },
  error: { color: COLORS.danger, fontSize: 18, fontWeight: 'bold' },
  input: {
    backgroundColor: COLORS.card,
    color: COLORS.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    margin: SPACING.md,
  },
  roles: { paddingHorizontal: SPACING.md, gap: SPACING.sm },
  roleButton: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  roleButtonSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  roleText: { color: COLORS.textMuted, fontSize: 14, fontWeight: '600' },
  roleTextSelected: { color: COLORS.background },
  list: { padding: SPACING.md },
});