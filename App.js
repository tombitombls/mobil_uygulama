// App.js
// Uygulamanın giriş noktası: veri, takım ve navigasyon burada birleşir.

import { StatusBar } from 'expo-status-bar';
import { DataProvider } from './src/context/DataContext';
import { TeamProvider } from './src/context/TeamContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    // TeamProvider, DataProvider'ın İÇİNDE olmalı: takım, karakter verisini kullanıyor
    <DataProvider>
      <TeamProvider>
        <RootNavigator />
        {/* Koyu zeminde saat ve pil yazıları beyaz görünsün */}
        <StatusBar style="light" />
      </TeamProvider>
    </DataProvider>
  );
}