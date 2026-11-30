import { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/app-context';
import { copy } from '@/constants/app-copy';

export function AppPage({ children }: PropsWithChildren) {
  const { language, toggleLanguage, themeMode, themeReady, themeError, toggleTheme, palette } = useApp();
  const t = copy[language];
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={[styles.brandIcon, { backgroundColor: palette.iconBackground, borderColor: palette.accent }]}><Text style={[styles.iconText, { color: palette.accentLight }]}>✦</Text></View>
          <View style={styles.brandCopy}>
            <Text style={[styles.title, { color: palette.accentLight }]}>{t.appTitle}</Text>
            <Text style={[styles.subtitle, { color: palette.muted }]}>{t.subtitle}</Text>
          </View>
          <View style={styles.headerControls}>
            <Pressable
              onPress={toggleTheme}
              disabled={!themeReady}
              accessibilityRole="button"
              accessibilityLabel={themeMode === 'dark' ? t.lightTheme : t.darkTheme}
              style={[styles.controlButton, { backgroundColor: palette.panel, borderColor: palette.border }, !themeReady && styles.disabledControl]}>
              <Text style={[styles.controlText, { color: palette.accentLight }]}>{themeMode === 'dark' ? '☀' : '☾'}</Text>
            </Pressable>
            <Pressable onPress={toggleLanguage} accessibilityRole="button" accessibilityLabel={t.language} style={[styles.controlButton, { backgroundColor: palette.panel, borderColor: palette.border }]}>
              <Text style={[styles.controlText, { color: palette.accentLight }]}>{language === 'pt' ? 'EN' : 'PT'}</Text>
            </Pressable>
          </View>
        </View>
        <View style={[styles.badge, { backgroundColor: palette.badgeBackground, borderColor: palette.badgeBorder }]}><Text style={[styles.badgeText, { color: palette.badgeText }]}>✧ {t.systemAgnostic}</Text></View>
        {themeError && <Text accessibilityRole="alert" style={{ color: palette.red, fontSize: 11, marginBottom: 12 }}>{t.themePreferenceError} {themeError}</Text>}
        {children}
        <View style={styles.footer}><Text style={[styles.footerText, { color: palette.muted }]}>{t.archetypeCount}</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 18, paddingBottom: 26, maxWidth: 720, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', paddingTop: 10, paddingBottom: 10, gap: 10 },
  brandIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  iconText: { fontSize: 24 },
  brandCopy: { flex: 1, minWidth: 185 },
  title: { fontSize: 15, fontWeight: '800', letterSpacing: 0.9 },
  subtitle: { fontSize: 11, marginTop: 2 },
  headerControls: { flexDirection: 'row', gap: 8, marginLeft: 'auto' },
  controlButton: { paddingVertical: 9, paddingHorizontal: 10, borderRadius: 10, borderWidth: 1 },
  controlText: { fontWeight: '800', fontSize: 12 },
  disabledControl: { opacity: 0.5 },
  badge: { alignSelf: 'flex-start', marginBottom: 16, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  badgeText: { fontSize: 10, fontWeight: '700' },
  footer: { alignItems: 'center', paddingTop: 18, paddingBottom: 6 },
  footerText: { fontSize: 10, letterSpacing: 0.8, textTransform: 'uppercase' },
});
