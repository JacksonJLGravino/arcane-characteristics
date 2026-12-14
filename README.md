# Arcane Characteris

Aplicativo para criar e organizar NPCs de RPG. Ele ajuda mestres e jogadores a definir a personalidade de personagens, preparar suas reações em diferentes situações e manter suas fichas à mão durante a criação de uma aventura ou sessão.

O app funciona em Android, iOS e na web. A interface está disponível em português e inglês.

## Recursos

### Criar NPCs

- Defina o nome, o papel ou a ocupação do personagem.
- Escolha um arquétipo ou sorteie um NPC com nome, ocupação e arquétipo.
- Personalize o título, a categoria, o perfil, os traços, a matriz comportamental e as anotações.
- Consulte e altere as informações antes de salvar a ficha.
- O sorteio de arquétipos considera as frequências definidas para cada personalidade.
- Antes do primeiro sorteio do dia, o app avisa que os campos atuais serão substituídos. É possível desativar esse aviso permanentemente neste dispositivo.

### Consultar arquétipos

- Explore 64 arquétipos formados pela combinação de 16 tipos de personalidade com quatro temperamentos.
- Pesquise por título, perfil, tipo ou temperamento.
- Filtre os resultados pela frequência do arquétipo.
- Selecione um arquétipo para usá-lo no gerador.

### Organizar fichas

- Salve NPCs no dispositivo e encontre-os pela busca por nome, papel, arquétipo ou detalhes da ficha.
- Abra a ficha completa, edite-a, substitua a ficha original ou salve uma cópia como nova ficha.
- Copie uma ficha em formato Markdown para a área de transferência.
- Exclua fichas após confirmar a ação.

### Personalizar a interface

- Alterne entre português e inglês.
- Escolha entre os temas claro e escuro. A preferência de tema fica salva no dispositivo.

## Armazenamento e privacidade

As fichas e a preferência de tema são armazenadas localmente com AsyncStorage. O app não sincroniza os dados com um servidor. A cópia em Markdown serve para transferir uma ficha manualmente; o app não oferece importação nem exportação de arquivos ou backup em nuvem.

## Tecnologias

- Expo e React Native
- TypeScript
- Expo Router
- AsyncStorage para persistência local

## Executar o projeto

Requer Node.js e pnpm.

```bash
pnpm install
pnpm start
```

Para iniciar diretamente em uma plataforma:

```bash
pnpm android
pnpm ios
pnpm web
```

## Estrutura do projeto

- `src/app/`: telas do gerador, da biblioteca e dos NPCs salvos.
- `src/components/`: componentes reutilizáveis da interface e das fichas.
- `src/context/`: estado compartilhado e persistência local.
- `src/constants/`: textos da interface e paletas de tema.
- `src/data/`: arquétipos, frequências e papéis disponíveis.
- `src/types/`: tipos usados pelas fichas de NPC.
- `projeto base/`: versão HTML de referência do projeto.

## Verificação

```bash
pnpm exec tsc --noEmit
pnpm exec expo export --platform web
```
