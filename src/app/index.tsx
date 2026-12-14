import { useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';

import { AppPage } from '@/components/app-page';
import { AppButton, Field, Panel, SectionHeading } from '@/components/ui';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { getArchetype, getBehavior, getProfile, getRandomArchetype } from '@/data/archetypes';
import { NPC_ROLES } from '@/data/npc-roles';

const names = ['Vance Sterling', 'Kaelen Drake', 'Evelyn Thorne', 'Roderick Cross', 'Aria Vance', 'Jax Mercer', 'Aurelia Frost', 'Dante Black', 'Soren Nightshade', 'Celeste Vesper'];

export default function GeneratorScreen() {
  const router = useRouter();
  const { language, draft, updateDraft, saveNpc, copyMarkdown, loadingSaved, palette } = useApp();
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
            <AppButton label={t.randomize} onPress={randomize} secondary />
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
    </AppPage>
  );
}
