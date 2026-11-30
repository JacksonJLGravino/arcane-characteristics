import { useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';

import { ArchetypeCard, BehaviorBlock } from '@/components/archetype-card';
import { AppPage } from '@/components/app-page';
import { AppButton, Field, Panel, SectionHeading } from '@/components/ui';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { getArchetype, getBehavior, getFrequency, getProfile, getRandomArchetype, temperamentColors } from '@/data/archetypes';

const names = ['Vance Sterling', 'Kaelen Drake', 'Evelyn Thorne', 'Roderick Cross', 'Aria Vance', 'Jax Mercer', 'Aurelia Frost', 'Dante Black', 'Soren Nightshade', 'Celeste Vesper'];
const roles = ['Capitão / Comandante', 'Investigador / Detetive', 'Mercador / Fixer', 'Estrategista / Vizir', 'Infiltrador / Espião', 'Cientista / Erudito', 'Diplomata / Embaixador', 'Navegador / Piloto'];

export default function GeneratorScreen() {
  const router = useRouter();
  const { language, draft, updateDraft, saveNpc, copyMarkdown, loadingSaved, palette } = useApp();
  const t = copy[language];
  const archetype = getArchetype(draft.archetypeId);
  const title = archetype[language];
  const profile = getProfile(archetype, language);
  const behavior = getBehavior(archetype, language);
  const frequency = getFrequency(archetype.weight, language);

  const randomize = () => {
    const selected = getRandomArchetype();
    const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
    updateDraft({
      name: pick(names),
      role: pick(roles),
      archetypeId: selected.id,
      notes: language === 'pt' ? 'NPC sorteado com amostragem por probabilidade real.' : 'Randomized using weighted archetype probabilities.',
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
        <View style={{ marginBottom: 13 }}>
          <AppButton label={`🎲  ${t.randomize}`} onPress={randomize} secondary />
        </View>
        <Field label={t.name} value={draft.name} onChangeText={(name) => updateDraft({ name })} placeholder={t.namePlaceholder} returnKeyType="next" />
        <Field label={t.role} value={draft.role} onChangeText={(role) => updateDraft({ role })} placeholder={t.rolePlaceholder} returnKeyType="next" />
        <Text style={{ color: palette.muted, fontSize: 12, fontWeight: '700', marginBottom: 7 }}>{t.archetype}</Text>
        <ArchetypeCard
          archetype={archetype}
          language={language}
          actionLabel={t.chooseArchetype}
          onPress={() => router.navigate('/explore')}
        />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Text style={{ color: palette.muted, fontSize: 11 }}>{t.frequency}</Text>
          <Text style={{ color: palette.accentLight, fontSize: 11, fontWeight: '800' }}>{frequency.tier} · ~{frequency.chance}%</Text>
        </View>
        <Field label={t.notes} value={draft.notes} onChangeText={(notes) => updateDraft({ notes })} placeholder={t.notesPlaceholder} multiline />
        <AppButton label={`📜  ${t.save}`} onPress={() => void save()} disabled={loadingSaved} />
        {loadingSaved && <Text style={{ color: palette.muted, fontSize: 11, textAlign: 'center', marginTop: 9 }}>{t.loading}</Text>}
      </Panel>

      <Panel style={{ borderColor: temperamentColors[archetype.temperament] }}>
        <View style={{ borderBottomWidth: 1, borderBottomColor: palette.border, paddingBottom: 13, marginBottom: 14 }}>
          <Text style={{ color: palette.muted, fontSize: 10, fontWeight: '800', marginBottom: 5 }}>{archetype.mbti} · {archetype.temperament} · {frequency.tier}</Text>
          <Text style={{ color: palette.text, fontSize: 23, fontWeight: '900' }}>{draft.name.trim() || 'NPC'}</Text>
          <Text style={{ color: palette.accentLight, fontSize: 16, fontWeight: '800', marginTop: 3 }}>{title.title}</Text>
          <Text style={{ color: palette.muted, fontSize: 12, marginTop: 5 }}>{draft.role || title.category} · {title.category}</Text>
        </View>
        <Text style={{ color: palette.accentLight, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', marginBottom: 7 }}>{t.profile}</Text>
        <Text style={{ color: palette.body, fontSize: 12, lineHeight: 19, marginBottom: 5 }}>{profile.motto}</Text>
        <Text style={{ color: palette.muted, fontSize: 11, lineHeight: 17, marginBottom: 16 }}>{t.traits}: {profile.traits}</Text>
        <SectionHeading title={t.matrix} />
        <BehaviorBlock title={`🤝  ${t.encounter}`} text={behavior.encounter} />
        <BehaviorBlock title={`🗡️  ${t.betrayal}`} text={behavior.betrayal} color={palette.red} />
        <BehaviorBlock title={`🔥  ${t.pressure}`} text={behavior.pressure} color={palette.blue} />
        <BehaviorBlock title={`💰  ${t.bribe}`} text={behavior.bribe} color={palette.green} />
        <BehaviorBlock title={`🔮  ${t.motivation}`} text={behavior.secretGoal} />
        <BehaviorBlock title={`🎭  ${t.roleplay}`} text={behavior.roleplayTip} color={palette.muted} />
        <AppButton label={`📋  ${t.copy}`} onPress={() => void copyMarkdown()} secondary />
      </Panel>
    </AppPage>
  );
}
