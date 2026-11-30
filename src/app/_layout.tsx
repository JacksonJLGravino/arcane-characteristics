import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import AppTabs from '@/components/app-tabs';
import { AppProvider, useApp } from '@/context/app-context';

export default function TabLayout() {
  return (
    <AppProvider>
      <ThemedTabs />
    </AppProvider>
  );
}

function ThemedTabs() {
  const { themeMode } = useApp();
  const theme = themeMode === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider value={theme}>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <AppTabs />
    </ThemeProvider>
  );
}
