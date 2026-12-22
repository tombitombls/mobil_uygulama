// src/screens/MyTeamScreen.js
// Takımım sekmesi: takım puanı, takımdaki karakterler ve "Çıkar" butonları.

import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import CharacterCard from '../components/CharacterCard';
import { STATS, TEAM_CAPACITY, WEIGHTED_STAT } from '../constants/config';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { useTeam } from '../context/TeamContext';

// find: STATS içinde ağırlıklı statı bulur, .label ile Türkçe adını alır -> "Güç"
const weightedLabel = STATS.find((stat) => stat.key === WEIGHTED_STAT).label;

export default function MyTeamScreen({ navigation }) {
  const { loading, error } = useData();
  const { team, teamScore, removeFromTeam } = useTeam();

  // Karakter verisi gelmeden takım gösterilemez
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.message}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>Takım yüklenemedi</Text>
        <Text style={styles.message}>{error}</Text>
      </View>
    );
  }

  // Takım boşsa mesaj ve listeye götüren buton
  if (team.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyIcon}>🛡️</Text>
        <Text style={styles.emptyTitle}>Takımın henüz boş</Text>
        <Text style={styles.message}>
          Karakterler sekmesinden en fazla {TEAM_CAPACITY} kahraman seçebilirsin.
        </Text>
        <AppButton title="Karakterlere Git" onPress={() => navigation.navigate('Characters')} />
      </View>
    );
  }

  return (
    <FlatList
      data={team}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      // ListHeaderComponent: listenin en üstünde bir kez çizilen bölüm
      ListHeaderComponent={
        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Takım Puanı</Text>
          <Text style={styles.score}>{teamScore}</Text>
          <Text style={styles.scoreInfo}>
            {team.length}/{TEAM_CAPACITY} kahraman • Ağırlıklı stat: {weightedLabel}
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.member}>
          <CharacterCard
            character={item}
            onPress={() => navigation.navigate('Detail', { id: item.id })}
          />
          <AppButton title="Çıkar" variant="danger" onPress={() => removeFromTeam(item.id)} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  emptyIcon: { fontSize: 60, marginBottom: SPACING.md },
  emptyTitle: { color: COLORS.text, fontSize: 20, fontWeight: 'bold' },
  message: {
    color: COLORS.textMuted,
    fontSize: 15,
    textAlign: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  list: { padding: SPACING.md },
  scoreCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  scoreLabel: { color: COLORS.textMuted, fontSize: 14 },
  score: { color: COLORS.primary, fontSize: 48, fontWeight: 'bold' },
  scoreInfo: { color: COLORS.textMuted, fontSize: 13 },
  member: { marginBottom: SPACING.lg }, // Her karakter ile butonu bir grup gibi dursun
});