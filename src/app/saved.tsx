import { useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';

import { ArchetypeCard } from '@/components/archetype-card';
import { AppPage } from '@/components/app-page';
import { AppButton, Panel, SectionHeading } from '@/components/ui';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { getArchetype } from '@/data/archetypes';

export default function SavedScreen() {
  const router = useRouter();
  const { language, savedNpcs, loadingSaved, storageError, deleteNpc, copyMarkdown, shareJson, updateDraft, palette } = useApp();
  const t = copy[language];

  const confirmDelete = (id: string, name: string) => {
    Alert.alert(
      language === 'pt' ? 'Excluir NPC?' : 'Delete NPC?',
      language === 'pt' ? `A ficha de ${name || 'NPC'} será removida deste dispositivo.` : `${name || 'NPC'} will be removed from this device.`,
      [
        { text: language === 'pt' ? 'Cancelar' : 'Cancel', style: 'cancel' },
        { text: t.delete, style: 'destructive', onPress: () => void deleteNpc(id) },
      ],
    );
  };

  return (
    <AppPage>
      <Panel>
        <SectionHeading title={t.savedTitle} accessory={<Text style={{ color: palette.accentLight, fontWeight: '900' }}>{savedNpcs.length}</Text>} />
        <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, marginBottom: 14 }}>{t.savedDescription}</Text>
        {storageError && <Text accessibilityRole="alert" style={{ color: palette.red, fontSize: 12, marginBottom: 12 }}>{storageError}</Text>}
        <AppButton label={`↗  ${t.export}`} onPress={() => void shareJson()} secondary disabled={loadingSaved || !savedNpcs.length} />
      </Panel>
      {loadingSaved ? (
        <Panel><Text style={{ color: palette.muted, textAlign: 'center', paddingVertical: 8 }}>{t.loading}</Text></Panel>
      ) : savedNpcs.length === 0 ? (
        <Panel>
          <Text style={{ color: palette.accentLight, fontSize: 19, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>{t.emptyTitle}</Text>
          <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginBottom: 16 }}>{t.emptyDescription}</Text>
          <AppButton label={t.createFirst} onPress={() => router.navigate('/')} />
        </Panel>
      ) : savedNpcs.map((npc) => {
        const archetype = getArchetype(npc.archetypeId);
        const date = new Date(npc.createdAt).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US');
        return (
          <Panel key={npc.id}>
            <Text style={{ color: palette.text, fontSize: 19, fontWeight: '900' }}>{npc.name || 'NPC'}</Text>
            <Text style={{ color: palette.muted, fontSize: 12, marginTop: 4, marginBottom: 13 }}>{npc.role || archetype[language].category}</Text>
            <ArchetypeCard
              archetype={archetype}
              language={language}
              actionLabel={t.edit}
              onPress={() => {
                updateDraft({ name: npc.name, role: npc.role, archetypeId: npc.archetypeId, notes: npc.notes });
                router.navigate('/');
              }}
            />
            {npc.notes ? <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, marginBottom: 12 }}>{npc.notes}</Text> : null}
            <Text style={{ color: palette.muted, fontSize: 10, marginBottom: 12 }}>{date}</Text>
            <View style={{ flexDirection: 'row', gap: 9 }}>
              <View style={{ flex: 1 }}><AppButton label={`📋  ${t.share}`} onPress={() => void copyMarkdown(npc)} secondary compact /></View>
              <View style={{ flex: 1 }}><AppButton label={`🗑  ${t.delete}`} onPress={() => confirmDelete(npc.id, npc.name)} secondary compact /></View>
            </View>
          </Panel>
        );
      })}
    </AppPage>
  );
}
