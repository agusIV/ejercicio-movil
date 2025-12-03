import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { View, ActivityIndicator, Text } from "react-native"
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAssets } from 'expo-asset' 

const cargarRecursos = [
  require(`@/assets/images/b-1-1.gif`), 
  require(`@/assets/images/b-1-2.gif`), 
  require(`@/assets/images/b-1-3.gif`), 
  require(`@/assets/images/b-2-1-facil.gif`),
  require(`@/assets/images/b-2-2-facil.gif`),
  require(`@/assets/images/b-2-3.gif`),
  require(`@/assets/images/b-3-1.gif`),
  require(`@/assets/images/b-3-2.gif`),
  require(`@/assets/images/b-3-3.gif`),
  require(`@/assets/images/b-4-1-facil.gif`),
  require(`@/assets/images/b-4-2.gif`),
  require(`@/assets/images/b-4-3.gif`),
  require(`@/assets/images/b-5-1.gif`),
  require(`@/assets/images/b-5-2.gif`),
  require(`@/assets/images/b-5-3.gif`),
  require(`@/assets/images/b-6.gif`),
]

export const unstable_settings = {
  anchor: '(tabs)',
};

function Cargando() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
      <ActivityIndicator size="large" color="#0000ff" />
      <Text style={{ marginTop: 10 }}>Cargando datos y recursos...</Text>
    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [recursos, error] = useAssets(cargarRecursos);

  if(!recursos) {
    return <Cargando/>
  }
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
