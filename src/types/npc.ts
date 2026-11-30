export type NpcDraft = {
  name: string;
  role: string;
  archetypeId: string;
  notes: string;
};

export type SavedNpc = NpcDraft & {
  id: string;
  createdAt: string;
};
