// src/context/TeamContext.js
// Takım verisini tutar, kuralları uygular ve telefona kaydeder.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { STATS, TEAM_CAPACITY, WEIGHTED_STAT } from '../constants/config';
import { useData } from './DataContext';

const STORAGE_KEY = 'team'; // Takımın telefonda kaydedildiği isim

const TeamContext = createContext(null);

export function TeamProvider({ children }) {
  const { getCharacterById } = useData();

  const [teamIds, setTeamIds] = useState([]);      // Takımdaki karakterlerin id'leri, ör. [1, 3]
  const [isLoaded, setIsLoaded] = useState(false); // Kayıtlı takım okundu mu?

  // 1) Uygulama açılınca kayıtlı takımı BİR KEZ oku
  useEffect(() => {
    const loadTeam = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        // AsyncStorage sadece yazı saklar. JSON.parse: "[1,3]" yazısını [1, 3] dizisine çevirir
        if (saved) setTeamIds(JSON.parse(saved));
      } catch (err) {
        console.log('Takım okunamadı:', err.message);
      } finally {
        setIsLoaded(true);
      }
    };
    loadTeam();
  }, []);

  // 2) Takım her değiştiğinde kaydet
  useEffect(() => {
    // Okuma bitmeden kaydetmeyiz, yoksa baştaki boş dizi kayıtlı takımın üzerine yazılır
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(teamIds)).catch((err) =>
      console.log('Takım kaydedilemedi:', err.message)
    );
  }, [teamIds, isLoaded]); // Bu değerlerden biri değişince çalışır

  const isFull = teamIds.length >= TEAM_CAPACITY; // Takım dolu mu?
  const isInTeam = (id) => teamIds.includes(id);  // Bu karakter takımda mı?

  // Ekle: karakter zaten takımdaysa veya takım doluysa hiçbir şey yapma
  const addToTeam = (id) => {
    if (isInTeam(id) || isFull) return;
    setTeamIds([...teamIds, id]); // Eski id'leri kopyala, sonuna yenisini ekle
  };

  // Çıkar: bu id dışındakileri bırak
  const removeFromTeam = (id) => {
    setTeamIds(teamIds.filter((teamId) => teamId !== id));
  };

  // id'leri karakterlere çevir. filter(Boolean): bulunamayanları (undefined) atar
  const team = teamIds.map((id) => getCharacterById(id)).filter(Boolean);

  // Takım Puanı = herkesin dört stat toplamı + ağırlıklı statın toplamı
  const teamScore = team.reduce((total, character) => {
    const statSum = STATS.reduce((sum, stat) => sum + character.stats[stat.key], 0);
    return total + statSum + character.stats[WEIGHTED_STAT];
  }, 0);

  return (
    <TeamContext.Provider
      value={{ team, teamScore, isFull, isInTeam, addToTeam, removeFromTeam }}
    >
      {children}
    </TeamContext.Provider>
  );
}

// Ekranlarda kısaca useTeam() yazmak için
export function useTeam() {
  return useContext(TeamContext);
}