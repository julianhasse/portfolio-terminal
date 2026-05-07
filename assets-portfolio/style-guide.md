# Hermes UI Style Guide

Source basis: Hermes Agent TUI source at `~/.hermes/hermes-agent/ui-tui/src/theme.ts` and related Ink components.

## Design principles

Hermes is a terminal-native UI. It should feel fast, dense, calm, and precise: dark by default, gold/amber brand accents, minimal chrome, and readable monospace text. Visual hierarchy comes from color, glyphs, spacing, and line rules rather than heavy panels.

## Typography

Hermes does not ship or enforce a custom font. It uses the active terminal monospace font.

Recommended fonts:

- Primary: JetBrains Mono, 13-15 px
- Alternatives: SF Mono, Berkeley Mono, Fira Code, IBM Plex Mono, Menlo
- Required traits: clear punctuation, visible box-drawing glyphs, complete Unicode/emoji coverage, distinguishable `0/O`, `1/l/I`

Text rules:

- Use monospace everywhere.
- Preserve terminal width; wrap assistant prose, truncate status and labels.
- Prefer short labels and compact metadata.
- Use bold sparingly, mainly for user-message glyphs or emphasis.
- Avoid italics in terminal-first surfaces unless terminal support is known.

## Brand tokens

| Token | Value |
|---|---|
| Product name | Hermes Agent |
| Brand icon | ⚕ |
| Prompt glyph | ❯ |
| Tool/activity glyph | ┊ |
| Default welcome | Type your message or /help for commands. |
| Default goodbye | Goodbye! ⚕ |
| Help header | (^_^)? Commands |

## Dark theme palette

Default theme for most terminals.

| Token | Hex | Usage |
|---|---:|---|
| primary | `#FFD700` | Highest-emphasis gold, banner/logo, active scrollbar thumb |
| accent | `#FFBF00` | Secondary amber accent, active highlights, hearts |
| border | `#CD7F32` | Rules, separators, box borders |
| text | `#FFF8DC` | Main assistant/body text |
| muted | `#CC9B1F` | Secondary metadata, tool output previews, low-emphasis lines |
| label | `#DAA520` | User labels, cwd/status labels |
| prompt | `#FFF8DC` | Input prompt glyph/text |
| completionBg | `#FFFFFF` | Completion menu background |
| completionCurrentBg | `#FFEFBF` | Current completion row; computed from white + accent at 25% |
| ok | `#4CAF50` | Success/healthy states |
| warn | `#FFA726` | Warning states |
| error | `#EF5350` | Error states |
| statusBg | `#1A1A2E` | Status-area background token |
| statusFg | `#C0C0C0` | Status foreground fallback |
| statusGood | `#8FBC8F` | Low context usage / good health |
| statusWarn | `#FFD700` | Medium context usage / warning |
| statusBad | `#FF8C00` | High context usage |
| statusCritical | `#FF6B6B` | Critical context usage |
| selectionBg | `#3A3A55` | Selected UI row/background |
| sessionLabel | `#CC9B1F` | Session labels |
| sessionBorder | `#CC9B1F` | Session borders |
| shellDollar | `#4DABF7` | Shell prompt dollar glyph |
| diffAdded | `#DCFFDC` | Added diff line background/foreground token |
| diffRemoved | `#FFDCDC` | Removed diff line background/foreground token |
| diffAddedWord | `#248A3D` | Added word highlight |
| diffRemovedWord | `#CF222E` | Removed word highlight |

## Light theme palette

Used when light mode is detected or forced.

| Token | Hex | Usage |
|---|---:|---|
| primary | `#8B6914` | Highest-emphasis gold on light backgrounds |
| accent | `#A0651C` | Secondary amber accent |
| border | `#7A4F1F` | Rules, separators, box borders |
| text | `#3D2F13` | Main text |
| muted | `#7A5A0F` | Secondary metadata |
| label | `#7A5A0F` | Labels |
| prompt | `#2B2014` | Input prompt glyph/text |
| completionBg | `#F5F5F5` | Completion menu background |
| completionCurrentBg | `#E0D1BF` | Current completion row; computed from `#F5F5F5` + accent at 25% |
| ok | `#2E7D32` | Success/healthy states |
| warn | `#E65100` | Warning states |
| error | `#C62828` | Error states |
| statusBg | `#F5F5F5` | Status-area background token |
| statusFg | `#333333` | Status foreground fallback |
| statusGood | `#2E7D32` | Low context usage / good health |
| statusWarn | `#8B6914` | Medium context usage / warning |
| statusBad | `#D84315` | High context usage |
| statusCritical | `#B71C1C` | Critical context usage |
| selectionBg | `#D4E4F7` | Selected UI row/background |
| sessionLabel | `#7A5A0F` | Session labels |
| sessionBorder | `#7A5A0F` | Session borders |
| shellDollar | `#1565C0` | Shell prompt dollar glyph |
| diffAdded | `#C8F0C8` | Added diff line token |
| diffRemoved | `#F0C8C8` | Removed diff line token |
| diffAddedWord | `#1B5E20` | Added word highlight |
| diffRemovedWord | `#B71C1C` | Removed word highlight |

## Theme selection

Dark is the default. Light mode is selected in this order:

1. `HERMES_TUI_LIGHT=true|1|yes|on` forces light; `false|0|no|off` forces dark.
2. `HERMES_TUI_THEME=light|dark` sets the named theme.
3. `HERMES_TUI_BACKGROUND` accepts a 3- or 6-digit hex background hint; luma >= 0.6 selects light.
4. `COLORFGBG` background slot `7` or `15` selects light; other 0-15 slots select dark.
5. `TERM_PROGRAM=Apple_Terminal` defaults to light when no stronger signal exists.

On Apple Terminal without truecolor, Hermes normalizes foreground colors to readable ANSI-256 equivalents.

## Layout and spacing

- Main transcript uses a left glyph rail of width 3.
- Message content width is `terminal columns - 5`, minimum 20 columns.
- User messages get one blank line above and below.
- Slash-command echoes get one blank line above.
- Diff segments get blank lines above and below.
- Tool previews render as compact rounded boxes with left margin 3 and horizontal padding 1.
- Floating overlays use double-line borders, top margin 1, and horizontal padding 1.
- Status rule is one row high and uses `─` separators.

## Message roles

| Role | Glyph | Body color | Prefix color |
|---|---|---|---|
| User | `❯` | `label` | `label` |
| Assistant | `┊` | `text` | `border` |
| Tool | `⚡` | `muted` | `muted` |
| System | `·` | inherited/default | `muted` |

## Status rule

Status content is compact and separator-driven:

`─ <status-or-spinner> │ <model> │ <context> │ [████░░░░░░] <pct>% │ <session-duration> │ <spawn-hud> │ <voice> │ <bg-count> │ <cost> ─ <cwd>`

Context bar:

- Width: 10 cells
- Filled glyph: `█`
- Empty glyph: `░`
- < 50%: `statusGood`
- 50-80%: `statusWarn`
- > 80%: `statusBad`
- >= 95%: `statusCritical`

## Activity indicators

Indicator styles:

| Style | Frames | Interval | Verb text |
|---|---|---:|---|
| kaomoji | `FACES` list | 2500 ms | yes |
| emoji | `⚕ `, `🌀`, `🤔`, `✨`, `🍵`, `🔮` | 600 ms | yes |
| ascii | `|`, `/`, `-`, `\` | 100 ms | yes |
| unicode | Braille spinner | >= 100 ms | no |

Busy state format:

`<frame> <verb>… · <duration>`

Use verbs such as browsing, asking, creating, reading, writing, searching, thinking, and running.

## Scrollbar

- Width: 1 cell
- Track glyph: `│`
- Thumb glyph: `┃`
- Default track: `muted`, dimmed
- Hover track: `border`
- Hover thumb: `accent`
- Grabbed thumb: `primary`

## Overlays and panels

Floating boxes:

- Border style: double
- Border color: contextual token, usually `border`, `accent`, `warn`, or `error`
- Padding X: 1
- Align: flex-start
- Use for pickers, command help, session tools, and transient controls.

Tool result previews:

- Border style: round
- Border color: `muted`
- Text color: `muted`
- Width: content-constrained, truncate-end
- Empty result label: `(empty tool result)`

Completion menus:

- Background: `completionBg`
- Current item background: `completionCurrentBg`
- Keep labels short; prefer command names and one-line descriptions.

## Markdown rendering

Assistant messages render markdown. Keep terminal constraints in mind:

- Favor concise paragraphs and lists.
- Use fenced code blocks for commands and file snippets.
- Keep tables narrow; avoid wide tables unless the user explicitly asks.
- Preserve ANSI output only for assistant/tool text where meaningful.

## Interaction components

Input prompt:

- Prompt glyph: `❯`
- Prompt color: `prompt`
- Shell dollar glyph token: `shellDollar`
- Long pasted user text may collapse to `[long message]` in display.

Good-vibes heart:

- Glyph: `♥`
- Colors sampled from `error`, `warn`, and `accent`
- Lifetime: 650 ms

Spawn HUD:

- Shows only when subagents are active or delegation is paused.
- Normal color: `muted`
- Warning color: `warn` when depth/concurrency ratio >= 0.66
- Error color: `error` when paused or at cap
- At cap prefix: `│ ⚠`

Voice label:

- Starts with `●`: `error`
- Starts with `◉`: `warn`
- Otherwise: `muted`

## Skin override keys

Skins can override these color keys:

- `ui_primary`
- `ui_accent`
- `ui_border`
- `ui_text`
- `ui_label`
- `ui_ok`
- `ui_error`
- `ui_warn`
- `banner_title`
- `banner_accent`
- `banner_border`
- `banner_text`
- `banner_dim`
- `prompt`
- `session_label`
- `session_border`
- `completion_menu_bg`
- `completion_menu_current_bg`
- `selection_bg`
- `shell_dollar`

Branding override keys:

- `agent_name`
- `prompt_symbol`
- `welcome`
- `goodbye`
- `help_header`

## Accessibility and contrast

- Do not put default gold text on bright backgrounds without switching to the light palette.
- Keep muted text readable; Hermes intentionally uses `#CC9B1F` instead of darker `#B8860B` for dark-theme muted copy.
- Do not rely on color alone for severity; include glyphs or labels such as `⚠`, `paused`, `error`, or `critical`.
- Maintain Unicode fallbacks for low-feature terminals: ascii indicator style should remain fully usable.

## Implementation notes

Primary files:

- `ui-tui/src/theme.ts`: theme tokens, light/dark detection, skin mapping
- `ui-tui/src/components/appChrome.tsx`: status rule, indicators, scrollbar, floating boxes
- `ui-tui/src/components/messageLine.tsx`: transcript message layout and role glyphs
- `ui-tui/src/domain/roles.ts`: role color/glyph mapping
- `ui-tui/src/banner.ts`: Hermes logo/caduceus gradient coloring
