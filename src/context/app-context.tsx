import AsyncStorage from '@react-native-async-storage/async-storage';
import { setStringAsync } from 'expo-clipboard';
import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { copy } from '@/constants/app-copy';
import { getPalette, ThemeMode } from '@/constants/palette';
import { getArchetype, getBehavior, getFrequency, getProfile, Language } from '@/data/archetypes';
import { localizeNpcRole } from '@/data/npc-roles';
import { NpcDraft, SavedNpc } from '@/types/npc';

const STORAGE_KEY = 'arcane-characteristics:npcs:v1';
const THEME_STORAGE_KEY = 'arcane-characteristics:theme:v1';

const initialDraft: NpcDraft = {
  name: 'Vance Sterling',
  role: 'Capitão / Comandante',
  archetypeId: 'INTJ_Colérico',
  notes: '',
};

type AppContextValue = {
  language: Language;
  toggleLanguage: () => void;
  themeMode: ThemeMode;
  palette: ReturnType<typeof getPalette>;
  themeReady: boolean;
  themeError: string | null;
  toggleTheme: () => void;
  draft: NpcDraft;
  updateDraft: (changes: Partial<NpcDraft>) => void;
  selectArchetype: (id: string) => void;
  savedNpcs: SavedNpc[];
  loadingSaved: boolean;
  storageError: string | null;
  saveNpc: (npc?: NpcDraft) => Promise<boolean>;
  updateSavedNpc: (id: string, npc: NpcDraft) => Promise<boolean>;
  deleteNpc: (id: string) => Promise<void>;
  copyMarkdown: (npc?: NpcDraft) => Promise<void>;
};

const AppContext = createContext<AppContextValue | null>(null);

function isSavedNpcList(value: unknown): value is SavedNpc[] {
  return Array.isArray(value) && value.every((item) =>
    typeof item === 'object' && item !== null &&
    typeof item.id === 'string' && typeof item.name === 'string' &&
    typeof item.role === 'string' && typeof item.archetypeId === 'string' &&
    typeof item.notes === 'string' && typeof item.createdAt === 'string' &&
    (item.behavior === undefined || (
      typeof item.behavior === 'object' && item.behavior !== null &&
      typeof item.behavior.encounter === 'string' &&
      typeof item.behavior.betrayal === 'string' &&
      typeof item.behavior.pressure === 'string' &&
      typeof item.behavior.bribe === 'string' &&
      typeof item.behavior.secretGoal === 'string' &&
      typeof item.behavior.roleplayTip === 'string'
    )) &&
    (item.archetypeTitle === undefined || typeof item.archetypeTitle === 'string') &&
    (item.archetypeSubtitle === undefined || typeof item.archetypeSubtitle === 'string') &&
    (item.profileMotto === undefined || typeof item.profileMotto === 'string') &&
    (item.profileTraits === undefined || typeof item.profileTraits === 'string'),
  );
}

export function AppProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>('pt');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [themeReady, setThemeReady] = useState(false);
  const [themeError, setThemeError] = useState<string | null>(null);
  const [draft, setDraft] = useState(initialDraft);
  const [savedNpcs, setSavedNpcs] = useState<SavedNpc[]>([]);
  const [loadingSaved, setLoadingSaved] = useState(true);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!active || stored === null) return;
        const parsed: unknown = JSON.parse(stored);
        if (!isSavedNpcList(parsed)) {
          throw new Error('O arquivo local de NPCs está em um formato inválido.');
        }
        setSavedNpcs(parsed);
      })
      .catch((error: unknown) => {
        if (active) {
          const message = error instanceof Error ? error.message : 'Erro desconhecido.';
          setStorageError(`Não foi possível carregar seus NPCs salvos: ${message}`);
        }
      })
      .finally(() => {
        if (active) setLoadingSaved(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((stored) => {
        if (active && (stored === 'dark' || stored === 'light')) {
          setThemeMode(stored);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          const message = error instanceof Error ? error.message : 'Erro desconhecido.';
          setThemeError(message);
        }
      })
      .finally(() => {
        if (active) setThemeReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateDraft = (changes: Partial<NpcDraft>) => setDraft((current) => ({ ...current, ...changes }));
  const selectArchetype = (id: string) => setDraft((current) => ({
    ...current,
    archetypeId: id,
    role: localizeNpcRole(current.role, language),
    behavior: undefined,
    archetypeTitle: undefined,
    archetypeSubtitle: undefined,
    profileMotto: undefined,
    profileTraits: undefined,
  }));
  const toggleTheme = () => {
    if (!themeReady) return;
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
    AsyncStorage.setItem(THEME_STORAGE_KEY, nextTheme)
      .then(() => setThemeError(null))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : 'Erro desconhecido.';
        setThemeError(message);
        Alert.alert(copy[language].themePreferenceError, message);
      });
  };

  const persist = async (next: SavedNpc[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSavedNpcs(next);
      setStorageError(null);
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro desconhecido.';
      setStorageError(`Não foi possível salvar seus NPCs: ${message}`);
      Alert.alert('Falha ao salvar', `Seus dados não foram alterados. ${message}`);
      return false;
    }
  };

  const saveNpc = async (npc = draft) => {
    const next: SavedNpc[] = [
      { ...npc, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, createdAt: new Date().toISOString() },
      ...savedNpcs,
    ];
    if (!await persist(next)) return false;
    Alert.alert(language === 'pt' ? 'NPC salvo' : 'NPC saved', language === 'pt' ? 'A ficha foi adicionada à sua biblioteca.' : 'The sheet was added to your library.');
    return true;
  };

  const updateSavedNpc = async (id: string, npc: NpcDraft) => {
    const existing = savedNpcs.find((item) => item.id === id);
    if (!existing) {
      Alert.alert(language === 'pt' ? 'Falha ao atualizar' : 'Update failed', copy[language].npcNotFound);
      return false;
    }
    const next = savedNpcs.map((item) => item.id === id ? { ...existing, ...npc } : item);
    if (!await persist(next)) return false;
    Alert.alert(copy[language].npcUpdated, copy[language].npcUpdatedMessage);
    return true;
  };

  const deleteNpc = async (id: string) => {
    await persist(savedNpcs.filter((npc) => npc.id !== id));
  };

  const copyMarkdown = async (npc = draft) => {
    const archetype = getArchetype(npc.archetypeId);
    const defaultTitle = archetype[language];
    const title = npc.archetypeTitle ?? defaultTitle.title;
    const subtitle = npc.archetypeSubtitle ?? defaultTitle.category;
    const profile = getProfile(archetype, language);
    const motto = npc.profileMotto ?? profile.motto;
    const traits = npc.profileTraits ?? profile.traits;
    const behavior = npc.behavior ?? getBehavior(archetype, language);
    const frequency = getFrequency(archetype.weight, language);
    const isPt = language === 'pt';
    const markdown = `### ${npc.name || 'NPC'} — ${title}
* **${isPt ? 'Papel/Ocupação' : 'Role/Title'}:** ${npc.role}
* **${isPt ? 'Arquétipo' : 'Archetype'}:** ${title} (${subtitle})
* **${isPt ? 'Perfil' : 'Profile'}:** ${motto}
* **${isPt ? 'Estilo e traços' : 'Style and traits'}:** ${traits}
* **${isPt ? 'Frequência' : 'Frequency'}:** ${frequency.tier} (~${frequency.chance}%)

#### ${isPt ? 'Matriz comportamental' : 'Behavior matrix'}
* **${isPt ? 'Primeiro encontro' : 'First encounter'}:** ${behavior.encounter}
* **${isPt ? 'Traição' : 'Betrayal'}:** ${behavior.betrayal}
* **${isPt ? 'Sob pressão' : 'Under pressure'}:** ${behavior.pressure}
* **${isPt ? 'Suborno/negociação' : 'Bribe/negotiation'}:** ${behavior.bribe}
* **${isPt ? 'Motivação secreta' : 'Secret motivation'}:** ${behavior.secretGoal}
* **${isPt ? 'Dica de interpretação' : 'Roleplay tip'}:** ${behavior.roleplayTip}

* **${isPt ? 'Anotações' : 'Notes'}:** ${npc.notes || '-'}`;
    await setStringAsync(markdown);
    Alert.alert(isPt ? 'Ficha copiada' : 'Sheet copied', isPt ? 'Markdown copiado para a área de transferência.' : 'Markdown copied to the clipboard.');
  };

  const value: AppContextValue = {
    language,
    toggleLanguage: () => setLanguage((current) => current === 'pt' ? 'en' : 'pt'),
    themeMode,
    palette: getPalette(themeMode),
    themeReady,
    themeError,
    toggleTheme,
    draft,
    updateDraft,
    selectArchetype,
    savedNpcs,
    loadingSaved,
    storageError,
    saveNpc,
    updateSavedNpc,
    deleteNpc,
    copyMarkdown,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp deve ser usado dentro de AppProvider.');
  return value;
}
