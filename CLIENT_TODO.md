# Client to-do

Everything on the site that needs an answer or approval from GlowOKC. Each item is also marked `TODO(client)` in the code.

## Before launch

| # | What we need | What the site says now | Where |
|---|---|---|---|
| 1 | Confirm the manufacturer allows its logo to be removed from its marketing photos | Logos are cropped out of all 27 photos | `src/data/media.js`, `scripts/crop-logos/crop.mjs` |
| 2 | Confirm what a Christmas install includes, and whether lights are leased or purchased | Design, lights, installation, timers, takedown and storage are included; customers do not buy lights | `src/data/services.js` |
| 3 | Confirm GlowOKC offers the smart C9 seasonal system, and whether the Christmas photos show that product | The Christmas page describes it as available | `src/data/services.js` |
| 4 | Confirm manufacturer certification | No certification is claimed | `src/data/services.js` |
| 5 | Provide the full warranty document, including labor | "Lifetime warranty on defined main components", transferable if the home sells within 5 years | `src/data/services.js` |
| 6 | Confirm payment methods, deposit and financing | "Your quote lists the price and when payment is due" | `src/data/site.js` |
| 7 | Business hours | Hidden on the Contact page until provided | `src/data/site.js` (`HOURS`) |

## Please confirm these answers

| # | Question | What the site says now |
|---|---|---|
| 8 | When should customers book Christmas lights? | Early fall is best |
| 9 | How are mid-season bulb problems handled, and how fast? | You come back to fix it; no response time is promised |
| 10 | When does takedown happen? | In January |
| 11 | Do returning Christmas customers still get a reduced rate? | Yes (FAQ and Process pages) |
| 12 | How long does a typical permanent install take? | About a day for most homes |
| 13 | Do you work after hours for businesses? | Installs are planned around opening hours |
| 14 | Can several business locations be controlled together? | Discussed in the proposal; not promised |
| 15 | What is the weather rating of the landscape and step fixtures? | No rating is stated |

## Would improve the site

| # | What we need | Why |
|---|---|---|
| 16 | Google reviews | The home page reviews section stays hidden until there are real ones (`reviews` in `src/data/site.js`) |
| 17 | Approval to name the manufacturer's product line once in the spec table | It is left out until approved |
| 18 | Photos of GlowOKC's own permanent, commercial and landscape jobs | All current ones are example installations |
| 19 | Larger versions of the manufacturer photos | Most are only 960 pixels wide, so they look soft across a full screen |
