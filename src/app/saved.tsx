import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, ScrollView, Text, View } from 'react-native';

import { ArchetypeCard } from '@/components/archetype-card';
import { AppPage } from '@/components/app-page';
import { AppButton, Field, Panel, SectionHeading } from '@/components/ui';
import { NpcSheet } from '@/components/npc-sheet';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { ARCHETYPES, getArchetype, getBehavior, getProfile } from '@/data/archetypes';
import type { NpcDraft, SavedNpc } from '@/types/npc';

export default function SavedScreen() {
  const router = useRouter();
  const { language, savedNpcs, loadingSaved, storageError, deleteNpc, copyMarkdown, saveNpc, updateSavedNpc, palette } = useApp();
  const [expandedNpcId, setExpandedNpcId] = useState<string | null>(null);
  const [editingNpc, setEditingNpc] = useState<SavedNpc | null>(null);
  const [editDraft, setEditDraft] = useState<NpcDraft | null>(null);
  const [choosingArchetype, setChoosingArchetype] = useState(false);
  const [archetypeSearch, setArchetypeSearch] = useState('');
  const [savedSearch, setSavedSearch] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);
  const t = copy[language];
  const filteredSavedNpcs = useMemo(() => {
    const query = savedSearch.trim().toLocaleLowerCase(language === 'pt' ? 'pt-BR' : 'en');
    if (!query) return savedNpcs;

    return savedNpcs.filter((npc) => {
      const archetype = getArchetype(npc.archetypeId);
      const searchableText = [
        npc.name,
        npc.role,
        npc.archetypeTitle ?? archetype[language].title,
        npc.archetypeSubtitle ?? archetype[language].category,
        npc.profileMotto,
        npc.profileTraits,
        npc.notes,
      ].join(' ').toLocaleLowerCase(language === 'pt' ? 'pt-BR' : 'en');

      return searchableText.includes(query);
    });
  }, [language, savedNpcs, savedSearch]);
  const filteredArchetypes = ARCHETYPES.filter((archetype) => {
    const title = archetype[language];
    const profile = getProfile(archetype, language);
    const query = archetypeSearch.trim().toLocaleLowerCase(language === 'pt' ? 'pt-BR' : 'en');
    return !query || `${title.title} ${title.category} ${archetype.mbti} ${archetype.temperament} ${profile.motto} ${profile.traits}`
      .toLocaleLowerCase(language === 'pt' ? 'pt-BR' : 'en')
      .includes(query);
  });

  const openEditor = (npc: SavedNpc) => {
    const archetype = getArchetype(npc.archetypeId);
    const profile = getProfile(archetype, language);
    setEditingNpc(npc);
    setChoosingArchetype(false);
    setArchetypeSearch('');
    setEditDraft({
      name: npc.name,
      role: npc.role,
      archetypeId: npc.archetypeId,
      notes: npc.notes,
      behavior: npc.behavior ?? getBehavior(archetype, language),
      archetypeTitle: npc.archetypeTitle ?? archetype[language].title,
      archetypeSubtitle: npc.archetypeSubtitle ?? archetype[language].category,
      profileMotto: npc.profileMotto ?? profile.motto,
      profileTraits: npc.profileTraits ?? profile.traits,
    });
  };

  const closeEditor = () => {
    if (savingEdit) return;
    setEditingNpc(null);
    setEditDraft(null);
    setChoosingArchetype(false);
    setArchetypeSearch('');
  };

  const updateEditDraft = (changes: Partial<NpcDraft>) => {
    setEditDraft((current) => current ? { ...current, ...changes } : current);
  };

  const chooseArchetype = (id: string) => {
    const archetype = getArchetype(id);
    const profile = getProfile(archetype, language);
    updateEditDraft({
      archetypeId: id,
      archetypeTitle: archetype[language].title,
      archetypeSubtitle: archetype[language].category,
      profileMotto: profile.motto,
      profileTraits: profile.traits,
      behavior: getBehavior(archetype, language),
    });
    setChoosingArchetype(false);
    setArchetypeSearch('');
  };

  const saveAsNew = async () => {
    if (!editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      if (await saveNpc(editDraft)) {
        setEditingNpc(null);
        setEditDraft(null);
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const overwriteOriginal = async () => {
    if (!editingNpc || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      if (await updateSavedNpc(editingNpc.id, editDraft)) {
        setEditingNpc(null);
        setEditDraft(null);
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const confirmOverwrite = () => {
    Alert.alert(t.confirmOverwriteTitle, t.confirmOverwriteMessage, [
      { text: t.cancel, style: 'cancel' },
      { text: t.overwriteSheet, style: 'destructive', onPress: () => void overwriteOriginal() },
    ]);
  };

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
      <View style={{ marginBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Text style={{ color: palette.text, fontSize: 22, fontWeight: '900' }}>{t.savedTitle}</Text>
          <Text style={{ color: palette.accentLight, fontSize: 18, fontWeight: '800' }}>{filteredSavedNpcs.length}</Text>
        </View>
        {savedNpcs.length > 0 && (
          <Field
            value={savedSearch}
            onChangeText={setSavedSearch}
            placeholder={t.savedSearch}
            autoCorrect={false}
            clearButtonMode="while-editing"
          />
        )}
        {storageError && <Text accessibilityRole="alert" style={{ color: palette.red, fontSize: 12, marginBottom: 12 }}>{storageError}</Text>}
      </View>
      {loadingSaved ? (
        <Panel><Text style={{ color: palette.muted, textAlign: 'center', paddingVertical: 8 }}>{t.loading}</Text></Panel>
      ) : savedNpcs.length === 0 ? (
        <Panel>
          <Text style={{ color: palette.accentLight, fontSize: 19, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>{t.emptyTitle}</Text>
          <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginBottom: 16 }}>{t.emptyDescription}</Text>
          <AppButton label={t.createFirst} onPress={() => router.navigate('/')} />
        </Panel>
      ) : filteredSavedNpcs.length === 0 ? (
        <Panel><Text style={{ color: palette.muted, textAlign: 'center', paddingVertical: 8 }}>{t.noSavedResults}</Text></Panel>
      ) : filteredSavedNpcs.map((npc) => {
        const archetype = getArchetype(npc.archetypeId);
        const date = new Date(npc.createdAt).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US');
        const isExpanded = expandedNpcId === npc.id;
        return (
          <Panel key={npc.id}>
            {isExpanded ? (
              <>
                <NpcSheet npc={npc} />
                <Text style={{ color: palette.muted, fontSize: 10, marginBottom: 12 }}>{date}</Text>
                <View style={{ marginBottom: 10 }}>
                  <AppButton
                    label={t.edit}
                    onPress={() => openEditor(npc)}
                    secondary
                  />
                </View>
              </>
            ) : (
              <>
                <Text style={{ color: palette.text, fontSize: 19, fontWeight: '900' }}>{npc.name || 'NPC'}</Text>
                <Text style={{ color: palette.muted, fontSize: 12, marginTop: 4, marginBottom: 13 }}>{npc.role || npc.archetypeSubtitle || archetype[language].category}</Text>
                <ArchetypeCard
                  archetype={archetype}
                  language={language}
                  actionLabel={t.edit}
                  titleOverride={npc.archetypeTitle}
                  categoryOverride={npc.archetypeSubtitle}
                  profileOverride={npc.profileMotto}
                  onPress={() => openEditor(npc)}
                />
                {npc.notes ? <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, marginBottom: 12 }}>{npc.notes}</Text> : null}
                <Text style={{ color: palette.muted, fontSize: 10, marginBottom: 12 }}>{date}</Text>
              </>
            )}
            <View style={{ marginBottom: 10 }}>
              <AppButton
                label={isExpanded ? t.hideSheet : t.viewSheet}
                onPress={() => setExpandedNpcId(isExpanded ? null : npc.id)}
                secondary
              />
            </View>
            <View style={{ flexDirection: 'row', gap: 9 }}>
              <View style={{ flex: 1 }}><AppButton label={t.share} onPress={() => void copyMarkdown(npc)} secondary compact /></View>
              <View style={{ flex: 1 }}><AppButton label={t.delete} onPress={() => confirmDelete(npc.id, npc.name)} secondary compact danger /></View>
            </View>
          </Panel>
        );
      })}
      <Modal visible={editingNpc !== null} transparent animationType="slide" onRequestClose={closeEditor}>
        <View style={{ flex: 1, justifyContent: 'center', padding: 16, backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ maxHeight: '92%' }}>
            <Panel style={{ maxHeight: '100%', marginBottom: 0, padding: 0 }}>
              <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
                <SectionHeading title={t.editSheet} />
                {editDraft && (
                  <>
                    <Text style={{ color: palette.muted, fontSize: 12, marginBottom: 14 }}>
                      {t.archetype}: {getArchetype(editDraft.archetypeId)[language].title}
                    </Text>
                    <AppButton
                      label={t.changeArchetype}
                      onPress={() => setChoosingArchetype(true)}
                      secondary
                      compact
                    />
                    {choosingArchetype ? (
                      <>
                        <Field
                          value={archetypeSearch}
                          onChangeText={setArchetypeSearch}
                          placeholder={t.search}
                        />
                        {filteredArchetypes.length ? filteredArchetypes.map((archetype) => (
                          <ArchetypeCard
                            key={archetype.id}
                            archetype={archetype}
                            language={language}
                            actionLabel={t.useArchetype}
                            onPress={() => chooseArchetype(archetype.id)}
                          />
                        )) : (
                          <Text style={{ color: palette.muted, textAlign: 'center', paddingVertical: 8 }}>{t.noResults}</Text>
                        )}
                        <AppButton label={t.cancel} onPress={() => setChoosingArchetype(false)} secondary />
                      </>
                    ) : (
                      <>
                        <Field label={t.name} value={editDraft.name} onChangeText={(name) => updateEditDraft({ name })} />
                        <Field label={t.role} value={editDraft.role} onChangeText={(role) => updateEditDraft({ role })} />
                        <Field
                          key={`${editDraft.archetypeId}-title`}
                          label={t.archetypeTitle}
                          value={editDraft.archetypeTitle}
                          onChangeText={(archetypeTitle) => updateEditDraft({ archetypeTitle })}
                        />
                        <Field
                          key={`${editDraft.archetypeId}-subtitle`}
                          label={t.archetypeSubtitle}
                          value={editDraft.archetypeSubtitle}
                          onChangeText={(archetypeSubtitle) => updateEditDraft({ archetypeSubtitle })}
                        />
                        <Field
                          key={`${editDraft.archetypeId}-profile`}
                          label={t.profileMotto}
                          value={editDraft.profileMotto}
                          onChangeText={(profileMotto) => updateEditDraft({ profileMotto })}
                          multiline
                        />
                        <Field
                          key={`${editDraft.archetypeId}-traits`}
                          label={t.traits}
                          value={editDraft.profileTraits}
                          onChangeText={(profileTraits) => updateEditDraft({ profileTraits })}
                          multiline
                        />
                        <SectionHeading title={t.matrix} />
                        {([
                          ['encounter', t.encounter],
                          ['betrayal', t.betrayal],
                          ['pressure', t.pressure],
                          ['bribe', t.bribe],
                          ['secretGoal', t.motivation],
                          ['roleplayTip', t.roleplay],
                        ] as const).map(([key, label]) => (
                          <Field
                            key={`${editDraft.archetypeId}-${key}`}
                            label={label}
                            value={editDraft.behavior?.[key] ?? ''}
                            onChangeText={(text) => updateEditDraft({
                              behavior: { ...editDraft.behavior!, [key]: text },
                            })}
                            multiline
                          />
                        ))}
                        <Field label={t.notes} value={editDraft.notes} onChangeText={(notes) => updateEditDraft({ notes })} multiline />
                        <View style={{ gap: 9, marginTop: 4 }}>
                          <AppButton label={t.saveAsNew} onPress={() => void saveAsNew()} disabled={savingEdit} />
                          <AppButton label={t.overwriteSheet} onPress={confirmOverwrite} secondary disabled={savingEdit} />
                          <AppButton label={t.cancel} onPress={closeEditor} secondary disabled={savingEdit} />
                        </View>
                      </>
                    )}
                  </>
                )}
              </ScrollView>
            </Panel>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </AppPage>
  );
}
