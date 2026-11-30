# Arcane Characteris

Aplicativo para smartphone feito com Expo, React Native e TypeScript para criar NPCs de RPG, consultar 64 arquétipos e guardar fichas no dispositivo.

## Começar

```bash
npm install
npx expo start
```

Use `a` no terminal para abrir no Android, `i` para abrir no iOS ou `w` para visualizar a versão web. Para os comandos diretos, use `npm run android`, `npm run ios` ou `npm run web`.

## Recursos

- Gerador de NPC com sorteio ponderado por frequência, nome, ocupação e arquétipo.
- Biblioteca pesquisável e filtrável com 64 arquétipos, seus perfis e frequências.
- Fichas salvas localmente no dispositivo, com opção de excluir.
- Cópia das fichas em Markdown e compartilhamento das fichas salvas em JSON.
- Interface em português e inglês, com temas claro e escuro selecionáveis e adaptados para telas menores.

## Estrutura

- `src/app/`: rotas das abas Gerador, Biblioteca e Salvos.
- `src/components/`: componentes reutilizáveis de interface e fichas.
- `src/context/`: estado compartilhado e persistência dos NPCs.
- `src/data/`: arquétipos, probabilidades e geração de perfis.

Os NPCs e a preferência de tema são armazenados com AsyncStorage no dispositivo; não há sincronização com servidor. O tema escuro é o padrão inicial. A versão HTML original permanece em `projeto base/` como referência.

## Verificação

```bash
npx tsc --noEmit
npx expo export --platform web
```
