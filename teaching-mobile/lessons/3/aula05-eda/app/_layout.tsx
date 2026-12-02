import { Stack } from 'expo-router';
import { AcoesProvider } from '../src/acoes';
export default function RootLayout() {
  return <AcoesProvider><Stack screenOptions={{headerShown:false}} /></AcoesProvider>;
}
