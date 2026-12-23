# Graph Report - space-runner  (2026-12-23)

## Corpus Check
- Corpus is ~6,545 words - fits in a single context window. You may not need a graph.

## Summary
- 223 nodes · 321 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Package Dependencies
- Game Loop & Audio
- ESLint Configuration
- Product & UI Shell
- Score, Constants & Entities
- TypeScript Configuration
- Starry Background Canvas
- Agent Guidelines & Docs
- Player Character Physics
- Package Scripts
- Prettier Configuration
- Webpack Bundling
- Shared Type Interfaces

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `$` - 15 edges
3. `Space Runner` - 13 edges
4. `init()` - 12 edges
5. `Character` - 12 edges
6. `Obstacles` - 12 edges
7. `gameOver()` - 9 edges
8. `Sound` - 8 edges
9. `extends` - 7 edges
10. `scripts` - 7 edges

## Surprising Connections (you probably didn't know these)
- `init()` --calls--> `AddStars()`  [EXTRACTED]
  src/scripts/app.ts → src/scripts/StarryBg.ts
- `init()` --calls--> `$`  [EXTRACTED]
  src/scripts/app.ts → src/scripts/util.ts
- `toggleSettings()` --calls--> `$`  [EXTRACTED]
  src/scripts/app.ts → src/scripts/util.ts
- `showGameOverInfo()` --calls--> `$`  [EXTRACTED]
  src/scripts/app.ts → src/scripts/util.ts
- `gameOver()` --calls--> `$`  [EXTRACTED]
  src/scripts/app.ts → src/scripts/util.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Agent Documentation System** — agents_agents_md, docs_agents_domain_domain_docs, docs_agents_issue_tracker_issue_tracker, docs_agents_triage_labels_triage_labels [EXTRACTED 1.00]
- **Space Runner Core UI Shell** — index_index_html, index_starry_canvas, index_game_container, index_settings_modal, index_leaderboard_el [EXTRACTED 1.00]
- **Space Runner Product Evolution** — product_space_runner, product_three_js_migration, product_optional_cloud_persistence, product_product_principles [EXTRACTED 1.00]

## Communities (13 total, 1 thin omitted)

### Community 0 - "Package Dependencies"
Cohesion: 0.06
Nodes (45): author, description, devDependencies, clean-webpack-plugin@^3.0.0, css-loader@^4.0.0, eslint@^7.5.0, eslint-config-airbnb-base@^14.2.0, eslint-config-prettier@^6.11.0 (+37 more)

### Community 1 - "Game Loop & Audio"
Cohesion: 0.09
Nodes (21): bgMusic, canvasEl, fetchMusicPreference(), gameOver(), hitDetection(), init(), musicBtn, obsts (+13 more)

### Community 2 - "ESLint Configuration"
Cohesion: 0.08
Nodes (24): env, browser, es6, extends, globals, Atomics, SharedArrayBuffer, ignorePatterns (+16 more)

### Community 3 - "Product & UI Shell"
Cohesion: 0.13
Nodes (19): ./dist/game.js, .gameContainer, #leaderboard, #settingsModal, #starry Canvas, Viewport Zoom Lock (user-scalable=0), MIT License, Accessibility & Inclusion (+11 more)

### Community 4 - "Score, Constants & Entities"
Cohesion: 0.21
Nodes (9): headerHeight, __LEADERBOARD_KEY__, __MUSIC_PREF_KEY__, pipeColorPalette, Score, $, getReadableDate(), getSortedScore() (+1 more)

### Community 5 - "TypeScript Configuration"
Cohesion: 0.12
Nodes (16): compilerOptions, alwaysStrict, downlevelIteration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, noFallthroughCasesInSwitch (+8 more)

### Community 6 - "Starry Background Canvas"
Cohesion: 0.24
Nodes (6): starColors, AddStars(), init(), initializeStars(), renderStars(), Star

### Community 7 - "Agent Guidelines & Docs"
Cohesion: 0.20
Nodes (8): One Export Per File Rule, Shortcut Comment Convention, Architecture Decision Records (docs/adr/), Domain Docs Convention, GLOSSARY.md, Local Markdown Issue Tracker, Wayfinder Map Convention, Triage Labels Vocabulary

### Community 9 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, build:prod, dev, lint, pretty, quality

### Community 10 - "Prettier Configuration"
Cohesion: 0.29
Nodes (6): bracketSpacing, printWidth, semi, singleQuote, tabWidth, useTabs

### Community 11 - "Webpack Bundling"
Cohesion: 0.33
Nodes (3): path, CleanPlugin, path

### Community 12 - "Shared Type Interfaces"
Cohesion: 0.50
Nodes (3): ICharacterDimensions, IObstacleMeasurements, ITopScore

## Knowledge Gaps
- **20 isolated node(s):** `eslint:recommended`, `plugin:@typescript-eslint/recommended`, `plugin:@typescript-eslint/recommended-requiring-type-checking`, `prettier`, `plugin:prettier/recommended` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 95 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Character` connect `Player Character Physics` to `Game Loop & Audio`, `Score, Constants & Entities`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `init()` (e.g. with `setMusicPreference()` and `startGame()`) actually correct?**
  _`init()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `eslint:recommended`, `plugin:@typescript-eslint/recommended`, `plugin:@typescript-eslint/recommended-requiring-type-checking` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05990338164251208 - nodes in this community are weakly interconnected._
- **Why does `Obstacles` connect `Game Loop & Audio` to `Score, Constants & Entities`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Game Loop & Audio` be split into smaller, more focused modules?**
  _Cohesion score 0.0915915915915916 - nodes in this community are weakly interconnected._
- **Should `ESLint Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._