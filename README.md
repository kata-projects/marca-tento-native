# ♠ Marca Tento Native

Um marcador digital de pontos para o jogo de **Truco**, desenvolvido com React Native e Expo. Controle as rodadas em tempo real com interface limpa, responsiva e acessível.

<div align="center">

[![Expo](https://img.shields.io/badge/Expo-51.0-000020?style=flat-square&logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.74.5-61dafb?style=flat-square&logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**iOS** • **Android** • **Web**

</div>

---

## 🎯 Funcionalidades

- **Placar para 2 Times** — Gestão completa de pontos entre dois times
- **Pontuação 0–12** — Acompanhamento acurado até a vitória
- **5 Botões de Pontuação** — Tanto (+1), Truco (+3), Seis (+6), Nove (+9), Doze (+12)
- **Detecção Automática de Vencedor** — Avisa quando alguém chega aos 12 pontos
- **Mão de Ferro** — Quando um time atinge 10 ou 11, apenas +1 ponto é permitido
- **Indicador Visual de Mão de Ferro** — Badge destacado no painel do time afetado
- **Reset de Partida** — Reinicie com segurança (com confirmação)
- **Nomes Customizáveis** — Edite o nome de cada time durante o jogo
- **Suporte Multiplataforma** — iOS, Android e Web com a mesma codebase
- **Responsivo** — Layout lado-a-lado em telas maiores (≥720px), empilhado em móveis
- **Dark-First** — Interface contraste azul ⇄ vermelho, tema escuro

---

## 📋 Requisitos

- **Node.js 18+** ([baixar](https://nodejs.org))
- **npm** ou **yarn** (inclusos com Node)
- **Expo CLI** (instalado via `npm install -g expo-cli`) — *opcional, `npx expo` funciona sem instalação global*

### Para Rodar Especificamente

| Plataforma | Requisito Extra |
|-----------|-----------------|
| **iOS**   | macOS + Xcode (simulador) ou iPhone com app Expo Go |
| **Android** | Android Studio (emulador) ou Android device com Expo Go |
| **Web**   | Nenhum (roda no navegador direto) |

---

## 🚀 Instalação e Uso

### 1. Clone o Repositório

```bash
git clone <seu-repo> "Marca Tento Native"
cd "Marca Tento Native"
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Inicie o Servidor Expo

```bash
npx expo start
```

Você verá um menu interativo. Escolha a plataforma:

#### **Para iOS (macOS)**

```bash
npx expo start --ios
```

Abre o simulador automaticamente. Se preferir Xcode:
```bash
npx expo start
# Depois pressione 'i'
```

#### **Para Android**

```bash
npx expo start --android
```

Android Studio deve estar rodando com um emulador, ou conecte um device via USB com depuração habilitada.

#### **Para Web**

```bash
npx expo start --web
```

Abre em `http://localhost:19006` no navegador padrão.

### 4. Usar no Celular (Sem Compilação)

1. Instale o app **Expo Go** do [App Store](https://apps.apple.com/app/expo-go/id982107779) ou [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. Execute `npx expo start` na pasta do projeto
3. Escaneie o QR code com seu celular
4. A app abre automaticamente

---

## 📖 Regras do Truco

### Objetivo

Primeira time a atingir **12 pontos** vence a partida.

### Pontuação

| Botão | Pontos | Descrição |
|-------|--------|-----------|
| **Tento** | +1 | Ponto padrão, sempre permitido |
| **Truco** | +3 | Apostado durante o jogo |
| **Seis** | +6 | Contra-truco de 6 pontos |
| **Nove** | +9 | Contra-truco de 9 pontos |
| **Doze** | +12 | Contra-truco máximo (raro) |

### Mão de Ferro ⚒️

Quando um time atinge **10 ou 11 pontos**:

- Apenas **Tanto (+1)** é permitido para **ambos os times**
- Botões Truco, Seis, Nove e Doze ficam **desabilitados** (cinzas)
- Um badge **"Mão de Ferro"** aparece no painel do time afetado
- A restrição só termina quando a partida é vencida ou resetada

### Fim da Partida

Quando alguém atinge **12 pontos**:

1. Overlay animado exibe o nome do vencedor
2. Todos os botões trancam
3. Toque **"Jogar Novamente"** para resetar e começar uma nova partida

---

## 📂 Estrutura do Projeto

```
Marca Tento Native/
├── App.tsx                          # Entrada da app (SafeAreaProvider + NavigationContainer)
├── app.json                         # Configuração Expo (nome, versão, assets)
├── package.json                     # Dependências e scripts
├── tsconfig.json                    # Configuração TypeScript
│
├── src/
│   ├── types/
│   │   └── game.ts                  # Tipos: TeamId, PointValue, Team, GameState, constantes
│   │
│   ├── theme/
│   │   └── colors.ts                # Paleta: azul/vermelho, neutros, status colors
│   │
│   ├── hooks/
│   │   └── useGameState.ts          # Hook: estado dos times, pontuação, detecção de vencedor
│   │
│   ├── navigation/
│   │   └── types.ts                 # RootStackParamList para tipagem de rotas
│   │
│   ├── components/
│   │   ├── ScoreDisplay.tsx         # Placar grande com animação de pulse e barra de progresso
│   │   ├── PointButton.tsx          # Botão genérico (+1/+3/+6/+9/+12)
│   │   ├── TeamPanel.tsx            # Painel do time: nome editável, score, grade de botões
│   │   └── WinnerBanner.tsx         # Overlay animado de vencedor
│   │
│   └── screens/
│       ├── HomeScreen.tsx           # Menu inicial: novo jogo, histórico (em breve)
│       └── GameScreen.tsx           # Tela principal: dois painéis, topbar, regras
│
├── assets/
│   ├── icon.png                     # Ícone da app (recomendado: 1024×1024)
│   ├── splash.png                   # Tela de splash (recomendado: 1080×1920)
│   ├── adaptive-icon.png            # Ícone adaptável Android (recomendado: 1024×1024)
│   └── favicon.png                  # Favicon web (recomendado: 192×192)
│
└── babel.config.js                  # Configuração Babel
```

### Principais Tipos e Constantes

**`src/types/game.ts`**

```typescript
export type TeamId = 'teamA' | 'teamB';
export type PointValue = 1 | 3 | 6 | 9 | 12;

export interface Team {
  id: TeamId;
  name: string;
  score: number;
  color: string;
  accentColor: string;
}

export interface GameState {
  teams: Record<TeamId, Team>;
  winner: TeamId | null;
  ironHand: boolean;
  ironHandTeams: TeamId[];
}

export const MAX_SCORE = 12;
export const POINT_VALUES: readonly PointValue[] = [1, 3, 6, 9, 12];
export const POINT_LABELS = {
  1: 'Tanto', 3: 'Truco', 6: 'Seis', 9: 'Nove', 12: 'Doze'
};
```

---

## 🔧 Scripts Disponíveis

```bash
# Inicia o servidor Expo (escolha plataforma no menu)
npm start

# Inicia direto para iOS
npm run ios

# Inicia direto para Android
npm run android

# Inicia direto para Web
npm run web

# Verifica tipos TypeScript
npm run typecheck

# Executa linter
npm run lint
```

---

## 🎨 Customização

### Cores

Edite `src/theme/colors.ts` para mudar a paleta. Atualmente:

- **Azul** (#1E90FF, #0047AB) para Time A
- **Vermelho** (#FF4444, #CC0000) para Time B
- **Neutros** (cinza escuro, branco) para backgrounds e textos

### Nomes dos Times

Os nomes padrão (Time A, Time B) são editáveis direto na tela. Toque no nome para mudar!

---

## 📦 Dependências Principais

| Pacote | Versão | Propósito |
|--------|--------|----------|
| `expo` | ~51.0 | Framework React Native unificado |
| `react` | 18.2.0 | UI library |
| `react-native` | 0.74.5 | Core cross-platform |
| `@react-navigation/native` | ^6.1.17 | Navegação entre telas |
| `@react-navigation/stack` | ^6.3.29 | Stack navigator (Home → Game) |
| `react-native-safe-area-context` | 4.10.5 | Gestão de notch/safe areas |
| `react-native-screens` | 3.31.1 | Otimização de performance nativa |

---

## 🚨 Assets Obrigatórios

A app roda sem assets (Expo exibe warnings), mas para publicação/distribuição, crie ou adicione:

```
assets/
├── icon.png                 (1024×1024 PNG)
├── splash.png               (1080×1920 PNG)
├── adaptive-icon.png        (1024×1024 PNG, Android)
└── favicon.png              (192×192 PNG, Web)
```

Coloque na pasta `assets/` raiz do projeto.

---

## 🤝 Contribuindo

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`)
3. Commit suas mudanças (`git commit -m 'Add: minha feature'`)
4. Push para a branch (`git push origin feature/minha-feature`)
5. Abra um Pull Request

### Padrões de Código

- **TypeScript**: sem `any`
- **Componentes**: funcionais com hooks
- **Nomes**: `camelCase` para variáveis/funções, `PascalCase` para componentes
- **Imports**: relativos (começam com `./` ou `../`)

---

## 📜 Licença

Este projeto é licenciado sob a [MIT License](LICENSE).

```
MIT License

Copyright (c) 2025 Nexus

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 📞 Suporte

Encontrou um bug ou tem sugestões? Abra uma [Issue](https://github.com/seu-usuario/marca-tento-native/issues) no repositório.

---

**Desenvolvido com ❤️ pela Nexus**
