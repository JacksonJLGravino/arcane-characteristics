export type Language = 'pt' | 'en';
export type Temperament = 'Colérico' | 'Sanguíneo' | 'Melancólico' | 'Fleumático';
export type Frequency = 'Muito Comum' | 'Comum' | 'Incomum' | 'Raro' | 'Muito Raro';
export type ArchetypeGroup = 'NT' | 'NF' | 'SJ' | 'SP';

type ArchetypeTitle = { title: string; category: string };
export type Archetype = {
  id: string;
  mbti: string;
  group: ArchetypeGroup;
  temperament: Temperament;
  weight: number;
  pt: ArchetypeTitle;
  en: ArchetypeTitle;
};

const temperamentOrder: Temperament[] = ['Colérico', 'Sanguíneo', 'Melancólico', 'Fleumático'];
const mbtiInfo: Record<string, { weight: number; group: ArchetypeGroup }> = {
  ISFJ: { weight: 13.8, group: 'SJ' },
  ESFJ: { weight: 12.3, group: 'SJ' },
  ISTJ: { weight: 11.6, group: 'SJ' },
  ISFP: { weight: 8.8, group: 'SP' },
  ESTJ: { weight: 8.7, group: 'SJ' },
  ESFP: { weight: 8.5, group: 'SP' },
  ENFP: { weight: 8.1, group: 'NF' },
  ISTP: { weight: 5.4, group: 'SP' },
  INFP: { weight: 4.4, group: 'NF' },
  ESTP: { weight: 4.3, group: 'SP' },
  INTP: { weight: 3.3, group: 'NT' },
  ENTP: { weight: 3.2, group: 'NT' },
  ENFJ: { weight: 2.5, group: 'NF' },
  INTJ: { weight: 2.1, group: 'NT' },
  ENTJ: { weight: 1.8, group: 'NT' },
  INFJ: { weight: 1.5, group: 'NF' },
};

const titleRows: Record<string, [string, string, string, string][]> = {
  INTJ: [
    ['O Conquistador Calculista', 'Estrategista Frio', 'The Calculating Conqueror', 'Cold Strategist'],
    ['O Visionário Audaz', 'Inovador Entusiasta', 'The Bold Visionary', 'Enthusiastic Innovator'],
    ['O Arquiteto Obcecado', 'Mestre de Planos Sombrios', 'The Obsessive Architect', 'Master of Dark Plans'],
    ['O Observador Silencioso', 'Estrategista Paciente', 'The Silent Observer', 'Patient Strategist'],
  ],
  INTP: [
    ['O Teórico Agressivo', 'Pesquisador Obstinado', 'The Aggressive Theorist', 'Obstinate Researcher'],
    ['O Acadêmico Excêntrico', 'Erudito Caótico', 'The Eccentric Academic', 'Chaotic Scholar'],
    ['O Decifrador Solitário', 'Eremita Analítico', 'The Solitary Decipherer', 'Analytical Hermit'],
    ['O Filósofo Distraído', 'Pensador Calmo', 'The Absent-Minded Philosopher', 'Calm Thinker'],
  ],
  ENTJ: [
    ['O Imperador Implacável', 'Comandante Absoluto', 'The Relentless Emperor', 'Absolute Commander'],
    ['O Líder Carismático', 'Orador Dominante', 'The Charismatic Leader', 'Dominant Orator'],
    ['O Perfeccionista Político', 'Estrategista de Estado', 'The Political Perfectionist', 'State Strategist'],
    ['O Governante Inabalável', 'Administrador Firme', 'The Unshakable Ruler', 'Steadfast Administrator'],
  ],
  ENTP: [
    ['O Provocador Dominante', 'Debatedor Agressivo', 'The Dominant Provocateur', 'Aggressive Debater'],
    ['O Visionário Caótico', 'Trapaceiro Genial', 'The Chaotic Visionary', 'Genius Trickster'],
    ['O Crítico Sarcástico', 'Estrategista Cético', 'The Sarcastic Critic', 'Skeptical Strategist'],
    ['O Negociador Descontraído', 'Ideador Pragmático', 'The Laid-back Negotiator', 'Pragmatic Idea Generator'],
  ],
  INFJ: [
    ['O Cruzado Idealista', 'Inquisidor Moral', 'The Idealistic Crusader', 'Moral Inquisitor'],
    ['O Guia Inspirador', 'Místico Empático', 'The Inspiring Guide', 'Empathetic Mystic'],
    ['O Profeta Trágico', 'Guardião de Destinos', 'The Tragic Prophet', 'Guardian of Fates'],
    ['O Mentor Paciente', 'Conselheiro Silencioso', 'The Patient Mentor', 'Silent Counselor'],
  ],
  INFP: [
    ['O Defensor Feroz', 'Protetor Reativo', 'The Fierce Defender', 'Reactive Protector'],
    ['O Sonhador Entusiasta', 'Contador de Histórias', 'The Enthusiastic Dreamer', 'Passionate Storyteller'],
    ['O Poeta Sombrio', 'Idealista Melancólico', 'The Dark Poet', 'Melancholic Idealist'],
    ['O Espírito Sereno', 'Guardião Tranquilo', 'The Serene Spirit', 'Tranquil Guardian'],
  ],
  ENFJ: [
    ['O Reformador Exigente', 'Líder de Causa', 'The Demanding Reformer', 'Cause Leader'],
    ['O Farol Comunitário', 'Unificador Inspirador', 'The Community Beacon', 'Inspiring Unifier'],
    ['O Protetor Atormentado', 'Guardião Leal', 'The Tormented Protector', 'Loyal Guardian'],
    ['O Diplomata Pacifista', 'Mediador Harmônico', 'The Pacifist Diplomat', 'Harmonic Mediator'],
  ],
  ENFP: [
    ['O Catalisador Audaz', 'Líder Rebelde', 'The Bold Catalyst', 'Rebel Leader'],
    ['O Espírito Indomável', 'Explorador Entusiasta', 'The Indomitable Spirit', 'Enthusiastic Explorer'],
    ['O Buscador Nostálgico', 'Idealista Melancólico', 'The Nostalgic Seeker', 'Melancholic Idealist'],
    ['O Nômade Descontraído', 'Viajante Amigável', 'The Laid-back Nomad', 'Friendly Wanderer'],
  ],
  ISTJ: [
    ['O Executor da Ordem', 'Comandante Rígido', 'The Order Enforcer', 'Rigid Commander'],
    ['O Guardião Sociável', 'Administrador Popular', 'The Sociable Keeper', 'Popular Administrator'],
    ['O Arquivista Obcecado', 'Preservador Tradicional', 'The Obsessive Archivist', 'Traditional Preserver'],
    ['O Sentinela Inabalável', 'Guarda Metódico', 'The Unshakable Sentinel', 'Methodical Guard'],
  ],
  ISFJ: [
    ['O Protetor Proativo', 'Defensor Combatente', 'The Proactive Defender', 'Combatant Shield'],
    ['O Provedor Acolhedor', 'Cuidador Caloroso', 'The Welcoming Provider', 'Warm Caregiver'],
    ['O Guardião da Memória', 'Defensor Devoto', 'The Keeper of Memory', 'Devout Protector'],
    ['O Pilar Silencioso', 'Servo Resiliente', 'The Silent Pillar', 'Resilient Servant'],
  ],
  ESTJ: [
    ['O Comandante de Ferro', 'Diretor Implacável', 'The Iron Commander', 'Relentless Executive'],
    ['O Organizador Dinâmico', 'Líder Operacional', 'The Dynamic Organizer', 'Operational Leader'],
    ['O Burocrata Exato', 'Inspetor Rigoroso', 'The Exact Bureaucrat', 'Rigorous Inspector'],
    ['O Administrador Estável', 'Gestor Metódico', 'The Stable Administrator', 'Methodical Manager'],
  ],
  ESFJ: [
    ['O Patriarca Rígido', 'Líder Comunitário Firme', 'The Stern Patriarch', 'Firm Community Head'],
    ['O Anfitrião Lendário', 'Conector Social', 'The Legendary Host', 'Social Connector'],
    ['O Protetor Meticuloso', 'Guardião Zeloso', 'The Meticulous Protector', 'Zealous Guardian'],
    ['O Conciliador Pacífico', 'Ancião Acolhedor', 'The Peaceful Conciliator', 'Welcoming Elder'],
  ],
  ISTP: [
    ['O Especialista Letal', 'Operativo Direto', 'The Lethal Specialist', 'Direct Operative'],
    ['O Engenheiro Audaz', 'Improvisador Tático', 'The Bold Engineer', 'Tactical Improviser'],
    ['O Caçador Frio', 'Rastreante Silencioso', 'The Cold Hunter', 'Silent Tracker'],
    ['O Armeiro Paciente', 'Técnico Imperturbável', 'The Patient Artisan', 'Unflappable Technician'],
  ],
  ISFP: [
    ['O Duelista Impulsivo', 'Combatente Pragmático', 'The Impulsive Duelist', 'Pragmatic Fighter'],
    ['O Artista Livre', 'Explorador Espontâneo', 'The Free Artist', 'Spontaneous Explorer'],
    ['O Solitário Sensível', 'Observador Quieto', 'The Sensitive Loner', 'Quiet Observer'],
    ['O Espírito da Natureza', 'Nômade Pacífico', 'The Naturalist Spirit', 'Peaceful Nomad'],
  ],
  ESTP: [
    ['O Combatente Agressivo', 'Desafiador Destemido', 'The Aggressive Combatant', 'Fearless Challenger'],
    ['O Apostador Extravagante', 'Oportunista Carismático', 'The Extravagant Gambler', 'Charismatic Opportunist'],
    ['O Tático Cínico', 'Especialista Pragmático', 'The Cynical Tactician', 'Pragmatic Specialist'],
    ['O Sobrevivente Relaxado', 'Operador Descontraído', 'The Relaxed Survivor', 'Laid-back Operative'],
  ],
  ESFP: [
    ['O Performer Dominante', 'Líder de Palco Audaz', 'The Dominant Performer', 'Bold Stage Leader'],
    ['A Estrela Social', 'Encantador Nato', 'The Social Star', 'Natural Charmer'],
    ['O Artista Trágico', 'Performer Obscuro', 'The Tragic Artist', 'Obscure Performer'],
    ['O Bon-Vivant Pacificador', 'Aproveitador Amável', 'The Peaceful Bon-Vivant', 'Easygoing Hedonist'],
  ],
};

const temperamentTraits: Record<Temperament, Record<Language, string>> = {
  Colérico: {
    pt: 'Determinado, impulsivo, prático, dominante, impaciente.',
    en: 'Determined, impulsive, practical, dominant, impatient.',
  },
  Sanguíneo: {
    pt: 'Carismático, comunicativo, inconstante, otimista, expressivo.',
    en: 'Charismatic, communicative, mercurial, optimistic, expressive.',
  },
  Melancólico: {
    pt: 'Meticuloso, analítico, leal, cauteloso, reservado.',
    en: 'Meticulous, analytical, loyal, cautious, reserved.',
  },
  Fleumático: {
    pt: 'Calmo, diplomático, constante, pacífico, reservado.',
    en: 'Calm, diplomatic, steadfast, peaceful, reserved.',
  },
};

const philosophies: Record<ArchetypeGroup, Record<Temperament, Record<Language, string>>> = {
  NT: {
    Colérico: { pt: 'Conquista intelectual e domínio estratégico absoluto sobre sistemas e rivais', en: 'Intellectual conquest and absolute strategic mastery over systems and rivals' },
    Sanguíneo: { pt: 'Experimentação ousada, quebra de paradigmas e persuasão brilhante', en: 'Bold experimentation, paradigm-breaking, and brilliant persuasion' },
    Melancólico: { pt: 'Perfeição teórica, arquitetura de planos infalíveis e rigor lógico implacável', en: 'Theoretical perfection, infallible blueprint architecture, and relentless logical rigor' },
    Fleumático: { pt: 'Observação distanciada, síntese fria de padrões e autonomia silenciosa', en: 'Detached observation, cold pattern synthesis, and quiet autonomy' },
  },
  NF: {
    Colérico: { pt: 'Cruzada apaixonada por um ideal elevado e mobilização intensa de pessoas', en: 'Passionate crusade for a high ideal and intense mobilization of people' },
    Sanguíneo: { pt: 'Inspiração contagiante, conexões profundas e busca por significado vivo', en: 'Contagious inspiration, deep human bonds, and pursuit of living meaning' },
    Melancólico: { pt: 'Devoção introspectiva a valores profundos, simbolismo e redenção pessoal', en: 'Introspective devotion to deep values, symbolism, and personal redemption' },
    Fleumático: { pt: 'Empatia serena, mediação de conflitos e preservação da harmonia moral', en: 'Serene empathy, conflict mediation, and preservation of moral harmony' },
  },
  SJ: {
    Colérico: { pt: 'Imposição rigorosa da ordem, hierarquia clara e execução implacável do dever', en: 'Strict enforcement of order, clear hierarchy, and relentless execution of duty' },
    Sanguíneo: { pt: 'Hospitalidade estruturada, proteção ativa da comunidade e coesão social', en: 'Structured hospitality, active community protection, and social cohesion' },
    Melancólico: { pt: 'Preservação meticulosa de tradições, registros e protocolos inegociáveis', en: 'Meticulous preservation of traditions, records, and non-negotiable protocols' },
    Fleumático: { pt: 'Estabilidade inabalável, constância confiável e resistência paciente ao caos', en: 'Unshakeable stability, reliable constancy, and patient resistance to chaos' },
  },
  SP: {
    Colérico: { pt: 'Ação tática imediata, audácia física e domínio prático do terreno', en: 'Immediate tactical action, physical boldness, and practical mastery of terrain' },
    Sanguíneo: { pt: 'Improviso carismático, busca por adrenalina e aproveitamento total do agora', en: 'Charismatic improvisation, thrill-seeking, and total mastery of the present moment' },
    Melancólico: { pt: 'Precisão técnica artesanal, leitura fria de riscos e independência pragmática', en: 'Artisanal technical precision, cold risk assessment, and pragmatic independence' },
    Fleumático: { pt: 'Adaptação fluida sem alarde, economia de esforços e sobrevivência tranquila', en: 'Fluid adaptation without fuss, economy of effort, and effortless survival' },
  },
};

const groupTraits: Record<ArchetypeGroup, Record<Language, [string, string]>> = {
  NT: { pt: ['visionário, incisivo, estratégico', 'analítico, autônomo, conceitual'], en: ['visionary, incisive, strategic', 'analytical, autonomous, conceptual'] },
  NF: { pt: ['persuasivo, idealista, magnético', 'empático, simbólico, convicto'], en: ['persuasive, idealistic, magnetic', 'empathetic, symbolic, resolute'] },
  SJ: { pt: ['organizador, assertivo, protetor', 'metódico, vigilante, leal'], en: ['organizing, assertive, protective', 'methodical, vigilant, loyal'] },
  SP: { pt: ['audacioso, oportunista, ágil', 'pragmático, observador, técnico'], en: ['audacious, opportunistic, agile', 'pragmatic, observant, technical'] },
};

export const ARCHETYPES: Archetype[] = Object.entries(mbtiInfo).flatMap(([mbti, info]) =>
  temperamentOrder.map((temperament, index) => {
    const row = titleRows[mbti][index];
    return {
      id: `${mbti}_${temperament}`,
      mbti,
      group: info.group,
      temperament,
      weight: info.weight,
      pt: { title: row[0], category: row[1] },
      en: { title: row[2], category: row[3] },
    };
  }),
);

export function getArchetype(id: string): Archetype {
  return ARCHETYPES.find((item) => item.id === id) ?? ARCHETYPES[0];
}

export function getFrequency(weight: number, language: Language): { tier: string; chance: string } {
  const tier: Frequency =
    weight >= 10 ? 'Muito Comum' : weight >= 5 ? 'Comum' : weight >= 2.5 ? 'Incomum' : weight >= 1.8 ? 'Raro' : 'Muito Raro';
  const translations: Record<Frequency, string> = {
    'Muito Comum': 'Very Common',
    Comum: 'Common',
    Incomum: 'Uncommon',
    Raro: 'Rare',
    'Muito Raro': 'Very Rare',
  };
  return { tier: language === 'pt' ? tier : translations[tier], chance: (weight / 4).toFixed(2) };
}

export function getProfile(archetype: Archetype, language: Language) {
  const isExtra = archetype.mbti.includes('E');
  const orientation = `${isExtra ? 'E' : 'I'}${archetype.mbti.endsWith('J') ? 'J' : 'P'}`;
  const nuance: Record<string, Record<Language, string>> = {
    EJ: { pt: 'expressa por meio de comando direto e resultados visíveis.', en: 'expressed through direct command and visible results.' },
    EP: { pt: 'impulsionada por oportunidades rápidas e movimento constante.', en: 'driven by fast opportunities and constant momentum.' },
    IJ: { pt: 'cultivada em segredo por meio de preparo metódico e convicção firme.', en: 'cultivated in private through methodical preparation and firm conviction.' },
    IP: { pt: 'guiada por critérios próprios, independência e adaptação silenciosa.', en: 'guided by internal criteria, independence, and silent adaptation.' },
  };
  const groupTrait = groupTraits[archetype.group][language][isExtra ? 0 : 1];
  return {
    motto: `${philosophies[archetype.group][archetype.temperament][language]}, ${nuance[orientation][language]}`,
    traits: `${temperamentTraits[archetype.temperament][language].replace(/\.$/, '')}, ${groupTrait}.`,
  };
}

const motivation: Record<ArchetypeGroup, Record<Temperament, Record<Language, string>>> = {
  NT: {
    Colérico: { pt: 'Orquestra nos bastidores a queda de uma liderança para assumir o controle de uma instituição-chave.', en: 'Orchestrates a leader’s downfall to seize control of a key institution.' },
    Sanguíneo: { pt: 'Testa ideias proibidas que podem revolucionar o equilíbrio de poder.', en: 'Tests forbidden ideas that could revolutionize the balance of power.' },
    Melancólico: { pt: 'Constrói um plano mestre para corrigir uma falha sistêmica intolerável.', en: 'Builds a master plan to correct a systemic flaw they cannot tolerate.' },
    Fleumático: { pt: 'Coleta informações de todos os lados para descobrir a verdade oculta.', en: 'Collects information from every side to uncover the hidden truth.' },
  },
  NF: {
    Colérico: { pt: 'Prepara uma reforma radical para libertar um grupo oprimido.', en: 'Prepares a radical reform to liberate an oppressed group.' },
    Sanguíneo: { pt: 'Reúne pessoas em torno de um sonho capaz de transformar a região.', en: 'Unites people around a dream capable of transforming the region.' },
    Melancólico: { pt: 'Carrega uma promessa antiga e procura alguém digno de herdar um segredo.', en: 'Carries an old vow and seeks someone worthy of inheriting a secret.' },
    Fleumático: { pt: 'Tenta evitar um conflito que destruiria inocentes, mesmo omitindo fatos.', en: 'Works to prevent a conflict that would destroy innocents, even by withholding facts.' },
  },
  SJ: {
    Colérico: { pt: 'Mantém uma operação paralela para restaurar a ordem e punir quem escapou da lei.', en: 'Runs a parallel operation to restore order and punish those beyond the law.' },
    Sanguíneo: { pt: 'Sustenta uma rede de favores para garantir que sua comunidade prospere.', en: 'Maintains a favor network to ensure their community thrives.' },
    Melancólico: { pt: 'Protege um arquivo que poderia incriminar figuras poderosas.', en: 'Protects an archive that could incriminate powerful figures.' },
    Fleumático: { pt: 'Preserva um abrigo ou tradição esquecida para o momento certo.', en: 'Preserves a shelter or forgotten tradition for the right moment.' },
  },
  SP: {
    Colérico: { pt: 'Planeja um golpe audacioso para conquistar território ou independência.', en: 'Plans a bold heist to claim territory or independence.' },
    Sanguíneo: { pt: 'Joga em várias frentes por adrenalina e lucro, preparando uma saída espetacular.', en: 'Plays several sides for thrills and profit while preparing a spectacular exit.' },
    Melancólico: { pt: 'Rastreia um alvo ou objeto que lhe foi tomado no passado.', en: 'Tracks a target or object taken from them in the past.' },
    Fleumático: { pt: 'Acumula reservas e rotas de fuga para nunca depender de uma facção.', en: 'Builds reserves and escape routes to never depend on a faction.' },
  },
};

const encounterTone: Record<Temperament, Record<Language, string>> = {
  Colérico: { pt: 'Testa a competência do grupo e estabelece termos diretos.', en: 'Tests the party’s competence and sets direct terms.' },
  Sanguíneo: { pt: 'Quebra o gelo com entusiasmo, perguntas curiosas e histórias envolventes.', en: 'Breaks the ice with enthusiasm, curious questions, and engaging stories.' },
  Melancólico: { pt: 'Observa em silêncio e analisa cada detalhe antes de confiar.', en: 'Watches quietly and studies every detail before trusting.' },
  Fleumático: { pt: 'Recebe o grupo com serenidade e escuta sem pressa.', en: 'Welcomes the party calmly and listens without rushing.' },
};

const betrayalTone: Record<Temperament, Record<Language, string>> = {
  Colérico: { pt: 'Responde com retaliação imediata e transforma a quebra de confiança em um confronto.', en: 'Responds with immediate retaliation and turns the breach of trust into a confrontation.' },
  Sanguíneo: { pt: 'Expõe a traição e mobiliza aliados para virar a situação a seu favor.', en: 'Exposes the betrayal and rallies allies to turn the situation around.' },
  Melancólico: { pt: 'Guarda cada evidência, prepara uma resposta calculada e não esquece a ofensa.', en: 'Keeps every piece of evidence, plans a calculated response, and does not forget the offense.' },
  Fleumático: { pt: 'Corta os vínculos com calma e evita gastar energia em vingança impulsiva.', en: 'Calmly cuts ties and avoids wasting energy on impulsive revenge.' },
};

const pressureTone: Record<Temperament, Record<Language, string>> = {
  Colérico: { pt: 'Assume o comando e exige uma ação decisiva.', en: 'Takes command and demands decisive action.' },
  Sanguíneo: { pt: 'Improvisa rapidamente e mantém o moral do grupo em alta.', en: 'Improvises quickly and keeps the party’s morale high.' },
  Melancólico: { pt: 'Procura a falha da ameaça e segue um plano de contingência.', en: 'Looks for the threat’s weakness and follows a contingency plan.' },
  Fleumático: { pt: 'Mantém a compostura e escolhe o momento certo para agir.', en: 'Keeps composure and waits for the right moment to act.' },
};

export type BehaviorMatrix = {
  encounter: string;
  betrayal: string;
  pressure: string;
  bribe: string;
  secretGoal: string;
  roleplayTip: string;
};

export function getBehavior(archetype: Archetype, language: Language): BehaviorMatrix {
  const { temperament, group, mbti } = archetype;
  const isPt = language === 'pt';
  const extras: Record<ArchetypeGroup, Record<Language, string>> = {
    NT: { pt: 'Com foco em lógica, estratégia e padrões ocultos.', en: 'With a focus on logic, strategy, and hidden patterns.' },
    NF: { pt: 'Sondando os ideais e a lealdade de cada pessoa.', en: 'Probing everyone’s ideals and loyalty.' },
    SJ: { pt: 'Exigindo respeito às regras e às responsabilidades.', en: 'Expecting respect for rules and responsibilities.' },
    SP: { pt: 'Avaliando riscos práticos, reflexos e oportunidades.', en: 'Assessing practical risks, reflexes, and opportunities.' },
  };
  const energyStyle: Record<Temperament, Record<Language, string>> = {
    Colérico: { pt: 'Fale com firmeza e frases curtas; use gestos assertivos.', en: 'Speak firmly in short sentences; use assertive gestures.' },
    Sanguíneo: { pt: 'Use voz expressiva, humor e gestos vivos.', en: 'Use an expressive voice, humor, and lively gestures.' },
    Melancólico: { pt: 'Fale com precisão e pausas; observe antes de responder.', en: 'Speak precisely with pauses; observe before answering.' },
    Fleumático: { pt: 'Mantenha voz serena, ritmo constante e postura relaxada.', en: 'Keep a calm voice, steady pace, and relaxed posture.' },
  };
  const orientation = mbti.endsWith('J') ? (isPt ? 'Define prazos e organiza aliados.' : 'Sets deadlines and organizes allies.') : (isPt ? 'Improvisa e aproveita oportunidades inesperadas.' : 'Improvises and takes unexpected opportunities.');
  const bribeBase: Record<ArchetypeGroup, Record<Language, string>> = {
    NT: { pt: 'Calcula o valor estratégico da oferta e exige garantias.', en: 'Calculates the offer’s strategic value and demands guarantees.' },
    NF: { pt: 'Só considera a oferta se ela respeitar seus valores e protegidos.', en: 'Considers the offer only if it respects their values and those they protect.' },
    SJ: { pt: 'Exige termos claros, pagamento verificável e cumprimento do acordo.', en: 'Demands clear terms, verifiable payment, and a fulfilled agreement.' },
    SP: { pt: 'Avalia o ganho imediato e negocia em busca de uma vantagem prática.', en: 'Weighs the immediate gain and negotiates for a practical advantage.' },
  };
  const bribeEnding: Record<Temperament, Record<Language, string>> = {
    Colérico: { pt: 'dita o preço final.', en: 'dictates the final price.' },
    Sanguíneo: { pt: 'pechincha com charme e pede um bônus.', en: 'haggles with charm and asks for a bonus.' },
    Melancólico: { pt: 'examina a oferta à procura de armadilhas.', en: 'inspects the offer for hidden traps.' },
    Fleumático: { pt: 'mantém a expressão neutra.', en: 'keeps a neutral expression.' },
  };
  return {
    encounter: `${encounterTone[temperament][language]} ${extras[group][language]}`,
    betrayal: betrayalTone[temperament][language],
    pressure: pressureTone[temperament][language],
    bribe: `${bribeBase[group][language]} ${bribeEnding[temperament][language]}`,
    secretGoal: `${motivation[group][temperament][language]} ${orientation}`,
    roleplayTip: `${isPt ? 'Voz e gestos:' : 'Voice and gestures:'} ${energyStyle[temperament][language]}`,
  };
}

export function getRandomArchetype(): Archetype {
  const entries = Object.entries(mbtiInfo);
  const totalWeight = entries.reduce((sum, [, info]) => sum + info.weight, 0);
  let choice = Math.random() * totalWeight;
  const selected = entries.find(([, info]) => {
    choice -= info.weight;
    return choice < 0;
  })?.[0] ?? entries[0][0];
  const temperament = temperamentOrder[Math.floor(Math.random() * temperamentOrder.length)];
  return getArchetype(`${selected}_${temperament}`);
}

export const temperamentColors: Record<Temperament, string> = {
  Colérico: '#dc4a4a',
  Sanguíneo: '#eab308',
  Melancólico: '#38bdf8',
  Fleumático: '#34d399',
};
