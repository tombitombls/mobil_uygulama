// App.js
// Uygulamanın giriş noktası: veri sağlayıcı ve navigasyon burada birleşir.

import { StatusBar } from 'expo-status-bar';
import { DataProvider } from './src/context/DataContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    // DataProvider en dışta: tüm ekranlar aynı karakter verisine erişir
    <DataProvider>
      <RootNavigator />
      {/* Koyu zeminde saat ve pil yazıları beyaz görünsün */}
      <StatusBar style="light" />
    </DataProvider>
  );
}