// src/constants/config.js
// Kişisel kural: öğrenci numaramın son hanesi 1 -> kapasite 3, ağırlıklı stat power

// Takıma en fazla kaç karakter eklenebilir?
export const TEAM_CAPACITY = 3;

// Takım puanına bir kez daha eklenecek stat.
// JSON'daki stat adıyla birebir aynı yazılmalı.
export const WEIGHTED_STAT = 'power';

// Statların ekranda görünecek Türkçe adları.
// key: JSON'daki ad, label: kullanıcının gördüğü ad
export const STATS = [
  { key: 'power', label: 'Güç' },
  { key: 'defense', label: 'Savunma' },
  { key: 'magic', label: 'Büyü' },
  { key: 'speed', label: 'Hız' },
];