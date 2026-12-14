import type { Language } from '@/data/archetypes';

export const NPC_ROLES: Record<Language, string[]> = {
  pt: [
    'Capitão / Comandante',
    'Investigador / Detetive',
    'Mercador / Fixer',
    'Estrategista / Vizir',
    'Infiltrador / Espião',
    'Cientista / Erudito',
    'Diplomata / Embaixador',
    'Navegador / Piloto',
  ],
  en: [
    'Captain / Commander',
    'Investigator / Detective',
    'Merchant / Fixer',
    'Strategist / Vizier',
    'Infiltrator / Spy',
    'Scientist / Scholar',
    'Diplomat / Ambassador',
    'Navigator / Pilot',
  ],
};

export function localizeNpcRole(role: string, language: Language): string {
  const otherLanguage: Language = language === 'pt' ? 'en' : 'pt';
  const index = NPC_ROLES[otherLanguage].indexOf(role);
  return index < 0 ? role : NPC_ROLES[language][index] ?? role;
}
