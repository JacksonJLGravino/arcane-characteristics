import type { BehaviorMatrix } from '@/data/archetypes';

export type NpcDraft = {
  name: string;
  role: string;
  archetypeId: string;
  notes: string;
  behavior?: BehaviorMatrix;
  archetypeTitle?: string;
  archetypeSubtitle?: string;
  profileMotto?: string;
  profileTraits?: string;
};

export type SavedNpc = NpcDraft & {
  id: string;
  createdAt: string;
};
