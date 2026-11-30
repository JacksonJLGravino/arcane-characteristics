import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

import { copy } from '@/constants/app-copy';
import { ThemePalette } from '@/constants/palette';
import { useApp } from '@/context/app-context';

export default function AppTabs() {
  const { language, palette } = useApp();
  const t = copy[language];
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList style={[styles.tabList, { backgroundColor: palette.panel, borderColor: palette.border }]}>
        <TabTrigger name="index" href="/" asChild>
          <WebTab palette={palette} selectedColor={palette.selected}>{t.generator}</WebTab>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <WebTab palette={palette} selectedColor={palette.selected}>{t.library}</WebTab>
        </TabTrigger>
        <TabTrigger name="saved" href="/saved" asChild>
          <WebTab palette={palette} selectedColor={palette.selected}>{t.saved}</WebTab>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

function WebTab({ children, isFocused, onPress, palette, selectedColor }: { children: string; isFocused?: boolean; onPress?: () => void; palette: ThemePalette; selectedColor: string }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" style={[styles.tab, isFocused && { backgroundColor: selectedColor }]}>
      <Text style={[styles.tabText, { color: isFocused ? palette.accentLight : palette.muted }]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: { flex: 1 },
  tabList: { position: 'absolute', bottom: 14, alignSelf: 'center', flexDirection: 'row', gap: 6, padding: 8, borderRadius: 18, borderWidth: 1 },
  tab: { minWidth: 85, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  tabText: { fontSize: 12, fontWeight: '700' },
});
