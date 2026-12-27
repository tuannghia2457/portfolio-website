# Design

This covers the homepage and the 43030 coursework web, which share `src/styles.css`. `coursework/coursework.css` only adds what longer entries need: small labels, bullets, a photo and certificate images.

A typeset page, not a product site. It should read like the personal page of a young researcher.

## Layout

One grid, 53rem wide: an 11rem margin column and a 36rem text column. The margin holds context (affiliation, dates, prize) and the text column holds the content, like notes beside a paper. Below 44rem the two stack. A thin rule separates sections; nothing sits in a card.

## Type

STIX Two Text for everything. It was drawn for scientific publishing and has full Vietnamese support, which "Trần Tuấn Nghĩa" needs.

| Role | Size | Weight |
| --- | --- | --- |
| Name | 2.5rem (2.125rem on phones) | 500 |
| Section heading | 1.5rem | 500 |
| Project title | 1.25rem | 600 |
| Body | 1.125rem (1.0625rem on phones) | 400 |
| Notes, dates, navigation | 0.9375rem | 400 |

## Color

Defined in `src/styles.css`. Light and dark follow the visitor's system setting; there is no toggle.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#F7F7F6` | `#161718` | Background |
| `--ink` | `#1C1D1F` | `#E3E3E0` | Text and links |
| `--soft` | `#5C6064` | `#A0A4A7` | Notes and dates |
| `--rule` | `#D6D8D6` | `#36393B` | Separators |
| `--accent` | `#2E5E4E` | `#8FC2AE` | Link hover, focus and selection only |

`npm test` checks that text colors keep at least 4.5:1 contrast in both modes.

## Interaction

Links are underlined and turn green on hover. Navigation scrolls smoothly unless the visitor prefers reduced motion. There is no other animation.

## Avoid

Cards, gradients, badges, icons beside every label, all-caps labels, oversized headings, entrance animations.
