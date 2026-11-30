import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { ArchetypeCard } from '@/components/archetype-card';
import { AppPage } from '@/components/app-page';
import { AppButton, Panel, Pill, SectionHeading } from '@/components/ui';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { ARCHETYPES, getFrequency, getProfile } from '@/data/archetypes';

const frequencyLevels = [
  { sampleWeight: 13, key: 'veryCommon' },
  { sampleWeight: 8, key: 'common' },
  { sampleWeight: 3, key: 'uncommon' },
  { sampleWeight: 2, key: 'rare' },
  { sampleWeight: 1, key: 'veryRare' },
];

export default function LibraryScreen() {
  const { language, draft, selectArchetype, palette } = useApp();
  const router = useRouter();
  const t = copy[language];
  const [search, setSearch] = useState('');
  const [frequencyFilter, setFrequencyFilter] = useState('ALL');
  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(language === 'pt' ? 'pt-BR' : 'en');
    return ARCHETYPES.filter((archetype) => {
      const title = archetype[language];
      const profile = getProfile(archetype, language);
      const matchesSearch = !query || `${title.title} ${title.category} ${archetype.mbti} ${archetype.temperament} ${profile.motto} ${profile.traits}`.toLocaleLowerCase(language === 'pt' ? 'pt-BR' : 'en').includes(query);
      const matchesFrequency = frequencyFilter === 'ALL' || getFrequency(archetype.weight, language).tier === frequencyFilter;
      return matchesSearch && matchesFrequency;
    });
  }, [frequencyFilter, language, search]);

  return (
    <AppPage>
      <Panel>
        <SectionHeading title={t.libraryTitle} />
        <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, marginBottom: 14 }}>{t.libraryDescription}</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder={t.search}
          placeholderTextColor={palette.muted}
          autoCorrect={false}
          clearButtonMode="while-editing"
          style={{ minHeight: 46, color: palette.text, backgroundColor: palette.input, borderColor: palette.border, borderWidth: 1, borderRadius: 11, paddingHorizontal: 12, marginBottom: 12 }}
        />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Pill label={t.allFrequencies} selected={frequencyFilter === 'ALL'} onPress={() => setFrequencyFilter('ALL')} />
          {frequencyLevels.map(({ sampleWeight }) => {
            const label = getFrequency(sampleWeight, language).tier;
            return <Pill key={label} label={label} selected={frequencyFilter === label} onPress={() => setFrequencyFilter(label)} />;
          })}
        </View>
        <Text style={{ color: palette.muted, fontSize: 11, marginTop: 2 }}>{filtered.length} {t.results}</Text>
      </Panel>
      {filtered.length === 0 ? (
        <Panel><Text style={{ color: palette.muted, textAlign: 'center', paddingVertical: 8 }}>{t.noResults}</Text></Panel>
      ) : filtered.map((archetype) => (
        <ArchetypeCard
          key={archetype.id}
          archetype={archetype}
          language={language}
          actionLabel={archetype.id === draft.archetypeId ? (language === 'pt' ? 'Selecionado' : 'Selected') : t.useArchetype}
          onPress={() => {
            selectArchetype(archetype.id);
            router.navigate('/');
          }}
        />
      ))}
      <AppButton label={t.generator} onPress={() => router.navigate('/')} secondary />
    </AppPage>
  );
}
