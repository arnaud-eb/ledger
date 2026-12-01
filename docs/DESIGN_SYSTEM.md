# Design system

Tokens and component styles live in `src/theme.ts`. Components never hard-code colors, sizes or fonts (the flag artwork in `flags/` is the one exception). Dark theme only.

## Colors

| Token                  | Value     | Use                                       |
| ---------------------- | --------- | ----------------------------------------- |
| `background.rail`      | `#333E53` | sidebar, bottom nav                       |
| `background.default`   | `#3C4459` | page, inputs                              |
| `background.paper`     | `#465066` | cards, tables, dialogs                    |
| `surface.raised`       | `#4C5264` | active nav item, icon buttons             |
| `divider`              | `#5A677F` | separators                                |
| `controlBorder`        | `#979FAE` | input, select and outlined button borders |
| `text.primary`         | `#FFFFFF` | main text                                 |
| `text.secondary`       | `#C0C5D1` | labels, secondary text                    |
| `primary.main`         | `#A6E79C` | main action, focus ring, toast            |
| `primary.contrastText` | `#1B2418` | text on primary                           |
| `error.main`           | `#EF8C84` | error borders                             |
| `errorText`            | `#F8B4AE` | error messages                            |

Full-screen dialogs (phones) swap `background.default` and `background.paper`: page color for the dialog, paper color for its inputs. Text contrast is at least 4.5:1; control borders at least 3:1.

## Type, shape, spacing

- Inter. `h1` 28 (26 on phones) bold, `h2` 22 bold, body 15, secondary 13, labels 11 uppercase with 0.08em spacing. Sizes in `rem`. Amounts in tables, lists and the transfer summary use tabular numbers (`Money`).
- Radius: cards 16, inputs 12, buttons pill. Cards and buttons are flat; dialogs and the toast keep MUI's shadow.
- Spacing unit 8 px (`theme.spacing`), with half steps (4, 12, 20) for dense rows. Content max width 1200, centered.
- Focus: 2 px green everywhere: an outline on buttons and links, the border on inputs and selects.

## Buttons

One MUI `Button`: `contained` for the main action, `outlined` for secondary ones. No uppercase.

## Shared components (`src/components/ui/`)

`AppNav`, `PageHeader`, `FormDialog`, `FormField`, `SelectInput`, `CurrencyAvatar`, `Money`, `ListSkeleton`, `MessageCard`, `ToastProvider`, plus inline SVG `icons/` and `flags/`. `AppProviders` (theme, toast) and `ClientLink` (`next/link` for MUI) are setup only. Reuse one before creating a new component.

## Responsive

- Below 900 px (`md`): bottom nav instead of sidebar, list instead of table.
- Below 600 px (`sm`): dialogs go full screen.
