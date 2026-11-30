import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/context/app-context';
import { Archetype, getFrequency, getProfile, Language, temperamentColors } from '@/data/archetypes';

export function ArchetypeCard({
  archetype,
  language,
  actionLabel,
  onPress,
}: {
  archetype: Archetype;
  language: Language;
  actionLabel: string;
  onPress: () => void;
}) {
  const { palette } = useApp();
  const title = archetype[language];
  const profile = getProfile(archetype, language);
  const frequency = getFrequency(archetype.weight, language);
  return (
    <View style={[styles.card, { backgroundColor: palette.input, borderColor: palette.border, borderLeftColor: temperamentColors[archetype.temperament] }]}>
      <View style={styles.topLine}>
        <Text style={[styles.mbti, { color: palette.muted }]}>{archetype.mbti} · {archetype.temperament}</Text>
        <Text style={[styles.frequency, { color: palette.badgeText }]}>{frequency.tier} · {frequency.chance}%</Text>
      </View>
      <Text style={[styles.title, { color: palette.text }]}>{title.title}</Text>
      <Text style={[styles.category, { color: palette.accentLight }]}>{title.category}</Text>
      <Text style={[styles.profile, { color: palette.muted }]} numberOfLines={3}>{profile.motto}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [styles.action, { borderColor: palette.badgeBorder, backgroundColor: palette.badgeBackground }, pressed && styles.pressed]}>
        <Text style={[styles.actionText, { color: palette.accentLight }]}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

export function BehaviorBlock({ title, text, color }: { title: string; text: string; color?: string }) {
  const { palette } = useApp();
  return (
    <View style={[styles.behaviorBlock, { backgroundColor: palette.input, borderColor: palette.border }]}>
      <Text style={[styles.behaviorTitle, { color: color ?? palette.accentLight }]}>{title}</Text>
      <Text style={[styles.behaviorText, { color: palette.body }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: 1, borderLeftWidth: 3, padding: 14, marginBottom: 10 },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 9 },
  mbti: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase', flex: 1 },
  frequency: { fontSize: 9, fontWeight: '700' },
  title: { fontSize: 16, fontWeight: '800', lineHeight: 21 },
  category: { fontSize: 12, fontWeight: '700', marginTop: 3 },
  profile: { fontSize: 11, lineHeight: 17, fontStyle: 'italic', marginTop: 10, marginBottom: 12 },
  action: { minHeight: 39, alignItems: 'center', justifyContent: 'center', borderRadius: 10, borderWidth: 1 },
  actionText: { fontSize: 12, fontWeight: '800' },
  pressed: { opacity: 0.65 },
  behaviorBlock: { borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 9 },
  behaviorTitle: { fontSize: 11, fontWeight: '800', marginBottom: 5 },
  behaviorText: { fontSize: 12, lineHeight: 18 },
});
