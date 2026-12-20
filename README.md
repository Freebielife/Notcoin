# Notcoin Observatory

## О проекте / токене

Notcoin — проект в экосистеме TON с игровой платформой и инструментами знакомства с Web3 внутри Telegram. На официальном сайте среди игр представлен Notcoin clicker. Эта обсерватория отслеживает токен Notcoin (NOT) по указанному ниже контракту в TON.

Контракт в TON: `EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT`.

Описание составлено по первичным источникам проекта и метаданным контракта. Проверено: **2026-11-22**.

Источники:

- <https://notcoin.org/ecosystem/>
- <https://notcoin.org/history/>
- <https://tonapi.io/v2/jettons/EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT>

Standalone, bilingual (RU/EN) TON token observatory migrated to the canonical
[TON-Observatory-Template v2.0.0](https://github.com/Freebielife/TON-Observatory-Template/tree/2847f2e172147312ba205854e9e3ff04562dd5e3).
It is an independent community analytics site, not an official Notcoin service.

## Verified project identity

- NOT jetton master: `EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT`
- Decimals: 9
- STON.fi NOT/TON pool: `EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2`
- DeDust NOT/TON pool: `EQCUhnOllvxtLDEj3_9k0yMeTQ4Wv6rFBtXr2wnzKzucZeER`
- STON.fi NOT/USDT pool: `EQARK5MKz_MK51U5AZjK3hxhLg1SmQG2Z-4Pb7Zapi_xwmrN`
  (confirmed independently via Swap.coffee Read on 2026-12-17)
- Official channel supplied by the owner: https://t.me/notcoin
- Project home: https://notcoin.org/
- Official X: https://x.com/notcoin
- Main logo: `web/project-logo.webp`, rasterized locally from the rounded SVG
  linked on the [Notcoin project website](https://notcoin.org/):
  `https://cdn.joincommunity.xyz/explore/icons/notcoin-logo-rounded.svg`.
  The provenance and conversion are recorded in `.github/workflows/brand-logo.yml`.
- Animated section flag: `web/project-flag.webp`, TONecoFlags **#036**.
  The official circular hero logo and the animated section flag are separate assets.
  Multiple subdued token-flag emblems decorate transaction cards; the image
  remains embedded offline with the shared Old Icons.
- `build.py` embeds the logos, animated flags and icons in `index.html`,
  with no runtime image CDNs or external frontend scripts.

Pool sources:
- https://www.geckoterminal.com/ton/pools/EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2
- https://www.geckoterminal.com/ton/pools/EQCUhnOllvxtLDEj3_9k0yMeTQ4Wv6rFBtXr2wnzKzucZeER

## Service wallet label precedence

Notcoin checks the **complete Tonkeeper accounts.json** by exact TON address
before applying other blockchain-explorer, contract-interface, or user-supplied
labels. The 2026-11-22 snapshot has 540 source rows, 538 unambiguous accounts
and 235 strictly classified exchange/protocol service entries. Named individuals
remain ordinary holders. Fallback labels retain their source; no exchange
ownership is inferred from balances or highload-wallet contract types.
See [source audit](docs/TONKEEPER_DIRECTORY_AUDIT_2026-11-22.md).

## Files and operations

- `index.html`: standalone responsive page, no CDN-based frontend runtime.
- `data/snapshot.json`: embedded source data and remote refresh snapshot.
- `project.json`: token, source pools, socials and project-specific settings.
- `.github/workflows/update.yml`: receives workflow_dispatch and rebuilds
  the snapshot; source collection saves verified sections and preserves errors.
- `.github/workflows/visual-qa.yml`: v2 Chromium checks, screenshots at
  320 / 390 / 800 / 1280 px, bilingual controls, links, pools, TOP-20 and overflow.
- `qa/notcoin_v2.cjs`: independent v2 browser smoke test.

The historical market-cap series is inferred from on-chain DEX prices and
the **current** supply; it is an estimate, not the historical circulating
supply. The backfill adds older verified swaps incrementally. Top holder
rankings display a sampled top 100; the total holder count is sourced
separately. Service wallet labels are attributed, not inferred from size.

## Automated updates

The shared runner lives in `Freebielife/Ludoman/cloudflare/observatory-runner`.
Notcoin is registered there with `enabled: true` after the owner confirmed
adding this repository to the existing fine-grained GitHub token. The repository
is public, and the configured cadence is every 30 minutes at :20 / :50 UTC.

The GitHub Actions log on 2026-12-17 shows repeated successful
`workflow_dispatch` runs at the configured :20 / :50 UTC cadence.
The temporary GitHub cron (`17,47 * * * *`) remains as a fallback pending
an explicit scheduling clean-up. Never commit or share the Cloudflare token.

Publishing `index.html` to TON Sites / TON Storage is a separate owner-run step,
not performed by GitHub Actions. The public GitHub repository serves the
separate full history for online refresh; the site has a bounded offline copy.

## TON Sites HTML size budget

The v2.0.0 `index.html` embeds animated flags and Old Icons as well as a
**bounded offline snapshot**. The configured standalone HTML cap is
**2,500,000 bytes**; the tested candidate is **2,409,266 bytes**.
The complete blockchain history remains in `data/snapshot.json` on GitHub
and is fetched on demand. If GitHub is temporarily unavailable, the site
opens with its partial embedded data. A partial trade-history window must not
be represented as a complete 7-day or 30-day ranking.
**52,445 older legacy transaction rows were not promoted to the v2 price
series** because their price interpretation had not been independently
reverified (especially DeDust gas-inclusive event summaries). The pre-v2
main commit `cad84665f3120551cd095848720badad32e790e6` preserves the
original full snapshot for progressive, independently confirmed backfill.

## Run locally

```bash
python3 -m scripts.refresh_observatory
python3 build.py
python3 verify.py
python3 -m unittest discover -s tests -p 'test_*.py'
node --check web/app.js
node --test tests/*.test.cjs
```


## Observatory v2.0.0 (2026-12-17)
Migration on a dedicated QA branch from canonical
[TON-Observatory-Template](https://github.com/Freebielife/TON-Observatory-Template).
Confirmed: contract, 9 decimals, independent logo and animated TONecoFlags #036,
Telegram channel, official DEX NOT/TON and NOT/USDT pools.
Historical unverifiable DeDust TON action summaries are not promoted to prices.
The full old snapshot remains recoverable at the pre-migration main commit.
The source-attributed Tonkeeper address book and Binance/Bybit owner labels remain.
The single-page bundle has a 2.5 MB hard cap; full history is hosted on GitHub.



## V2 completion, 20 December 2026

See [release details and data limitations](docs/V2-20261220.md) and the [canonical change specification](docs/TON-observatories-changes.md). Run `python3 qa/v2_acceptance.py` after building for mobile/desktop and offline acceptance.
