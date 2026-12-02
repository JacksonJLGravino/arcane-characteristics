import { Text, View } from 'react-native';

import { BehaviorBlock } from '@/components/archetype-card';
import { SectionHeading } from '@/components/ui';
import { copy } from '@/constants/app-copy';
import { useApp } from '@/context/app-context';
import { getArchetype, getBehavior, getProfile } from '@/data/archetypes';
import type { NpcDraft } from '@/types/npc';

export function NpcSheet({
  npc,
}: {
  npc: NpcDraft;
}) {
  const { language, palette } = useApp();
  const t = copy[language];
  const archetype = getArchetype(npc.archetypeId);
  const defaultTitle = archetype[language];
  const title = npc.archetypeTitle ?? defaultTitle.title;
  const subtitle = npc.archetypeSubtitle ?? defaultTitle.category;
  const profile = getProfile(archetype, language);
  const motto = npc.profileMotto ?? profile.motto;
  const traits = npc.profileTraits ?? profile.traits;
  const behavior = npc.behavior ?? getBehavior(archetype, language);

  return (
    <View>
      <View style={{ borderBottomWidth: 1, borderBottomColor: palette.border, paddingBottom: 13, marginBottom: 14 }}>
        <Text style={{ color: palette.text, fontSize: 23, fontWeight: '900' }}>{npc.name.trim() || 'NPC'}</Text>
        <Text style={{ color: palette.accentLight, fontSize: 16, fontWeight: '800', marginTop: 3 }}>{title}</Text>
        <Text style={{ color: palette.muted, fontSize: 12, marginTop: 3 }}>{subtitle}</Text>
        {npc.role ? <Text style={{ color: palette.muted, fontSize: 12, marginTop: 5 }}>{t.role}: {npc.role}</Text> : null}
      </View>
      <Text style={{ color: palette.accentLight, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', marginBottom: 7 }}>{t.profile}</Text>
      <Text style={{ color: palette.body, fontSize: 12, lineHeight: 19, marginBottom: 5 }}>{motto}</Text>
      <Text style={{ color: palette.muted, fontSize: 11, lineHeight: 17, marginBottom: 16 }}>{t.traits}: {traits}</Text>
      <SectionHeading title={t.matrix} />
      <BehaviorBlock title={`🤝  ${t.encounter}`} text={behavior.encounter} />
      <BehaviorBlock title={`🗡️  ${t.betrayal}`} text={behavior.betrayal} color={palette.red} />
      <BehaviorBlock title={`🔥  ${t.pressure}`} text={behavior.pressure} color={palette.blue} />
      <BehaviorBlock title={`💰  ${t.bribe}`} text={behavior.bribe} color={palette.green} />
      <BehaviorBlock title={`🔮  ${t.motivation}`} text={behavior.secretGoal} />
      <BehaviorBlock title={`🎭  ${t.roleplay}`} text={behavior.roleplayTip} color={palette.muted} />
      {npc.notes.trim() ? (
        <>
          <Text style={{ color: palette.accentLight, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', marginBottom: 7 }}>{t.notes}</Text>
          <Text style={{ color: palette.body, fontSize: 12, lineHeight: 18, marginBottom: 14 }}>{npc.notes}</Text>
        </>
      ) : null}
    </View>
  );
}
