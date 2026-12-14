import { PropsWithChildren, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

import { useApp } from '@/context/app-context';

export function Panel({ children, style }: PropsWithChildren<{ style?: ViewStyle }>) {
  const { palette } = useApp();
  return <View style={[styles.panel, { backgroundColor: palette.panel, borderColor: palette.border }, style]}>{children}</View>;
}

export function SectionHeading({ title, accessory }: { title: string; accessory?: ReactNode }) {
  const { palette } = useApp();
  return (
    <View style={styles.headingRow}>
      <Text style={[styles.heading, { color: palette.accentLight }]}>{title}</Text>
      {accessory}
    </View>
  );
}

export function Field({ label, multiline, style, ...props }: TextInputProps & { label?: string }) {
  const { palette } = useApp();
  return (
    <View style={styles.fieldWrap}>
      {label && <Text style={[styles.fieldLabel, { color: palette.muted }]}>{label}</Text>}
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor={palette.muted}
        selectionColor={palette.accentLight}
        style={[styles.input, { backgroundColor: palette.input, borderColor: palette.border, color: palette.text }, multiline && styles.multiline, style]}
      />
    </View>
  );
}

export function AppButton({
  label,
  onPress,
  secondary = false,
  compact = false,
  disabled = false,
  danger = false,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  compact?: boolean;
  disabled?: boolean;
  danger?: boolean;
}) {
  const { palette } = useApp();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: secondary ? palette.input : palette.accent, borderColor: danger ? palette.red : secondary ? palette.border : palette.accent },
        compact && styles.compactButton,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressed,
      ]}>
      <Text style={[styles.buttonText, { color: danger ? palette.red : secondary ? palette.text : palette.primaryText }]}>{label}</Text>
    </Pressable>
  );
}

export function Pill({
  label,
  selected = false,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress: () => void;
}) {
  const { palette } = useApp();
  return (
    <Pressable onPress={onPress} style={[styles.pill, { backgroundColor: selected ? palette.selected : palette.input, borderColor: selected ? palette.accent : palette.border }]}>
      <Text style={[styles.pillText, { color: selected ? palette.accentLight : palette.muted }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: { padding: 16, borderRadius: 18, borderWidth: 1, marginBottom: 14 },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  heading: { fontSize: 15, fontWeight: '800', letterSpacing: 0.35, flex: 1 },
  fieldWrap: { marginBottom: 13 },
  fieldLabel: { fontSize: 12, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 46, borderRadius: 11, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 11, fontSize: 14 },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  button: { minHeight: 46, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 12, borderWidth: 1 },
  compactButton: { minHeight: 38, paddingHorizontal: 12 },
  disabledButton: { opacity: 0.45 },
  pressed: { opacity: 0.75, transform: [{ scale: 0.99 }] },
  buttonText: { fontSize: 13, fontWeight: '800' },
  pill: { borderWidth: 1, paddingHorizontal: 11, paddingVertical: 8, borderRadius: 20, marginRight: 7, marginBottom: 7 },
  pillText: { fontSize: 11, fontWeight: '700' },
});
