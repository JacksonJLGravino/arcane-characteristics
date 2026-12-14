import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, Modal, Pressable, Text, View } from 'react-native';

import { AppPage } from '@/components/app-page';
import { AppButton, Field, Panel, SectionHeading } from '@/components/ui';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { getArchetype, getBehavior, getProfile, getRandomArchetype } from '@/data/archetypes';
import { NPC_ROLES } from '@/data/npc-roles';

const names = ['Vance Sterling', 'Kaelen Drake', 'Evelyn Thorne', 'Roderick Cross', 'Aria Vance', 'Jax Mercer', 'Aurelia Frost', 'Dante Black', 'Soren Nightshade', 'Celeste Vesper'];
const RANDOMIZE_WARNING_DATE_KEY = 'arcane-characteristics:randomize-warning-date:v1';
const NEVER_SHOW_RANDOMIZE_WARNING_KEY = 'arcane-characteristics:never-show-randomize-warning:v1';

function getLocalDateKey() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function GeneratorScreen() {
  const router = useRouter();
  const { language, draft, updateDraft, saveNpc, copyMarkdown, loadingSaved, palette } = useApp();
  const [randomizeWarningVisible, setRandomizeWarningVisible] = useState(false);
  const [randomizeWarningStorageError, setRandomizeWarningStorageError] = useState<string | null>(null);
  const [neverShowRandomizeWarning, setNeverShowRandomizeWarning] = useState(false);
  const randomizePressInProgress = useRef(false);
  const t = copy[language];
  const archetype = getArchetype(draft.archetypeId);
  const archetypeText = archetype[language];
  const profile = getProfile(archetype, language);
  const behavior = draft.behavior ?? getBehavior(archetype, language);
  const behaviorFields = [
    { key: 'encounter', label: t.encounter },
    { key: 'betrayal', label: t.betrayal },
    { key: 'pressure', label: t.pressure },
    { key: 'bribe', label: t.bribe },
    { key: 'secretGoal', label: t.motivation },
    { key: 'roleplayTip', label: t.roleplay },
  ] as const;

  const randomize = () => {
    const selected = getRandomArchetype();
    const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
    updateDraft({
      name: pick(names),
      role: pick(NPC_ROLES[language]),
      archetypeId: selected.id,
      notes: '',
      behavior: undefined,
      archetypeTitle: undefined,
      archetypeSubtitle: undefined,
      profileMotto: undefined,
      profileTraits: undefined,
    });
  };

  const requestRandomize = async () => {
    if (randomizePressInProgress.current || randomizeWarningVisible) return;
    randomizePressInProgress.current = true;
    setRandomizeWarningStorageError(null);
    try {
      const neverShow = await AsyncStorage.getItem(NEVER_SHOW_RANDOMIZE_WARNING_KEY);
      if (neverShow === 'true') {
        randomize();
        return;
      }

      const today = getLocalDateKey();
      const warningDate = await AsyncStorage.getItem(RANDOMIZE_WARNING_DATE_KEY);
      if (warningDate === today) {
        randomize();
        return;
      }

      try {
        await AsyncStorage.setItem(RANDOMIZE_WARNING_DATE_KEY, today);
      } catch (error) {
        setRandomizeWarningStorageError(`${t.randomizeWarningStorageError} ${error instanceof Error ? error.message : 'Erro desconhecido.'}`);
      }
      setNeverShowRandomizeWarning(false);
      setRandomizeWarningVisible(true);
    } catch (error) {
      setRandomizeWarningStorageError(`${t.randomizeWarningStorageError} ${error instanceof Error ? error.message : 'Erro desconhecido.'}`);
      setNeverShowRandomizeWarning(false);
      setRandomizeWarningVisible(true);
    } finally {
      randomizePressInProgress.current = false;
    }
  };

  const cancelRandomize = () => {
    setRandomizeWarningVisible(false);
    setNeverShowRandomizeWarning(false);
  };
  const confirmRandomize = async () => {
    if (neverShowRandomizeWarning) {
      try {
        await AsyncStorage.setItem(NEVER_SHOW_RANDOMIZE_WARNING_KEY, 'true');
      } catch (error) {
        setRandomizeWarningStorageError(`${t.randomizeNeverWarningStorageError} ${error instanceof Error ? error.message : 'Erro desconhecido.'}`);
        return;
      }
    }
    setRandomizeWarningVisible(false);
    setNeverShowRandomizeWarning(false);
    randomize();
  };

  const save = async () => {
    if (!draft.name.trim()) {
      Alert.alert(language === 'pt' ? 'Informe um nome' : 'Name required', language === 'pt' ? 'Preencha o nome do NPC antes de salvar.' : 'Enter an NPC name before saving.');
      return;
    }
    await saveNpc();
  };

  return (
    <AppPage>
      <Panel>
        <SectionHeading title={t.parameters} />
        <View style={{ flexDirection: 'row', gap: 9, marginBottom: 13 }}>
          <View style={{ flex: 1 }}>
            <AppButton label={t.randomize} onPress={() => void requestRandomize()} secondary />
          </View>
          <View style={{ flex: 1 }}>
            <AppButton label={t.chooseArchetype} onPress={() => router.navigate('/explore')} secondary />
          </View>
        </View>
        <Field label={t.name} value={draft.name} onChangeText={(name) => updateDraft({ name })} placeholder={t.namePlaceholder} returnKeyType="next" />
        <Field label={t.role} value={draft.role} onChangeText={(role) => updateDraft({ role })} placeholder={t.rolePlaceholder} returnKeyType="next" />
        <SectionHeading title={t.archetype} />
        <Field
          key={`${draft.archetypeId}-title`}
          label={t.archetypeTitle}
          value={draft.archetypeTitle ?? archetypeText.title}
          onChangeText={(archetypeTitle) => updateDraft({ archetypeTitle })}
        />
        <Field
          key={`${draft.archetypeId}-subtitle`}
          label={t.archetypeSubtitle}
          value={draft.archetypeSubtitle ?? archetypeText.category}
          onChangeText={(archetypeSubtitle) => updateDraft({ archetypeSubtitle })}
        />
        <SectionHeading title={t.profile} />
        <Field
          key={`${draft.archetypeId}-profile`}
          label={t.profileMotto}
          value={draft.profileMotto ?? profile.motto}
          onChangeText={(profileMotto) => updateDraft({ profileMotto })}
          multiline
        />
        <Field
          key={`${draft.archetypeId}-traits`}
          label={t.traits}
          value={draft.profileTraits ?? profile.traits}
          onChangeText={(profileTraits) => updateDraft({ profileTraits })}
          multiline
        />
        <SectionHeading title={t.matrix} />
        {behaviorFields.map(({ key, label }) => (
          <Field
            key={`${draft.archetypeId}-${key}`}
            label={label}
            value={behavior[key]}
            onChangeText={(text) => updateDraft({ behavior: { ...behavior, [key]: text } })}
            multiline
          />
        ))}
        {draft.behavior && (
          <View style={{ marginBottom: 13 }}>
            <AppButton label={t.resetBehavior} onPress={() => updateDraft({ behavior: undefined })} secondary compact />
          </View>
        )}
        <Field value={draft.notes} onChangeText={(notes) => updateDraft({ notes })} placeholder={t.notesPlaceholder} multiline />
        <View style={{ flexDirection: 'row', gap: 9 }}>
          <View style={{ flex: 1 }}>
            <AppButton label={t.copy} onPress={() => void copyMarkdown()} secondary />
          </View>
          <View style={{ flex: 1 }}>
            <AppButton label={t.save} onPress={() => void save()} disabled={loadingSaved} />
          </View>
        </View>
        {loadingSaved && <Text style={{ color: palette.muted, fontSize: 11, textAlign: 'center', marginTop: 9 }}>{t.loading}</Text>}
      </Panel>
      <Modal visible={randomizeWarningVisible} transparent animationType="fade" onRequestClose={cancelRandomize}>
        <View style={{ flex: 1, justifyContent: 'center', padding: 18, backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <Panel style={{ marginBottom: 0 }}>
            <SectionHeading title={t.randomizeWarningTitle} />
            <Text style={{ color: palette.body, fontSize: 13, lineHeight: 20, marginBottom: 14 }}>{t.randomizeWarningMessage}</Text>
            {randomizeWarningStorageError && (
              <Text accessibilityRole="alert" style={{ color: palette.red, fontSize: 11, lineHeight: 17, marginBottom: 14 }}>
                {randomizeWarningStorageError}
              </Text>
            )}
            <Pressable
              accessibilityRole="checkbox"
              accessibilityLabel={t.randomizeNeverAgain}
              accessibilityState={{ checked: neverShowRandomizeWarning }}
              onPress={() => setNeverShowRandomizeWarning((checked) => !checked)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, marginBottom: 12 }}>
              <View style={{
                width: 20,
                height: 20,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 5,
                borderWidth: 1,
                borderColor: neverShowRandomizeWarning ? palette.accent : palette.border,
                backgroundColor: neverShowRandomizeWarning ? palette.selected : palette.input,
              }}>
                {neverShowRandomizeWarning && <Text style={{ color: palette.accentLight, fontSize: 14, fontWeight: '900', lineHeight: 17 }}>✓</Text>}
              </View>
              <Text style={{ color: palette.text, fontSize: 12, flex: 1 }}>{t.randomizeNeverAgain}</Text>
            </Pressable>
            <View style={{ flexDirection: 'row', gap: 9 }}>
              <View style={{ flex: 1 }}><AppButton label={t.cancel} onPress={cancelRandomize} secondary /></View>
              <View style={{ flex: 1 }}><AppButton label={t.randomizeConfirm} onPress={confirmRandomize} /></View>
            </View>
          </Panel>
        </View>
      </Modal>
    </AppPage>
  );
}
