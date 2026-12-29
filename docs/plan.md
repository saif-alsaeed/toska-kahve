# Toska Kahve: website plan

Saved from the attached specification (`Toska_Kahve_website_plan_fc0363ec.pdf`, prepared 29 December 2026) so future tooling can read it directly.

## Confirmed facts

| Item | Roastery (Bantul) | Coffee shop (Wates) |
| --- | --- | --- |
| Address | Jl. KH Wahid Hasyim No.24, Bejen, Bantul 55712 | Jl. Bhayangkara No.17, Wates, Kulon Progo 55651 |
| Phone | +62 856-4130-1354 | +62 822-4353-9621 |
| Hours | Daily 08:00–24:00 | Daily 08:00–24:00 |
| Google rating (29 Dec 2026) | 4.9 (423 reviews) | 4.8 (1,095 reviews) |
| Typical spend | Rp 25,000–50,000 | Rp 25,000–50,000 |

## Best sellers named in plan
- Es Kopi Toska
- Es Kopi Kokap
- Salted Butterscotch
- Filter Coffee
- Matcha
- Chicken Katsu Curry

## Still needed from owner (`[TODO]`)
- Logo as SVG or large transparent PNG
- Current dine-in menu with prices (Drive folder "MENU TOSKA 24")
- 20–30 original photos: storefronts, rooftop, roaster, baristas, best sellers
- Which phone numbers are on WhatsApp
- Roasted bean list: origin, process, roast level, weight, price
- Reservation and event rules, wholesale offer, GoFood/GrabFood/ShopeeFood links
- Domain choice and permission to use the photos and brand
- Confirm open since 2017 (reported by local blog)
- Confirm both branches serve house-roasted beans
- Confirm Instagram handle and prayer room/parking per branch

## Routes
1. `/` Home
2. `/menu` Menu
3. `/roastery` Roastery & beans
4. `/bantul` Roastery (Bantul)
5. `/wates` Coffee shop (Wates)
6. `/about` About
7. `/reserve` Reservations & events

Default language: Indonesian (`id`), English under `/en/`.

## Conversion events
- `click_directions`
- `click_whatsapp`
- `view_menu`
- `click_delivery`
- `click_beans`

## Rules
- Real photos only — do not use AI-generated food or interior photos.
- Mark anything missing as `[TODO]`. Do not invent prices, reviews, or facts.
- Leave Google ratings out of `CafeOrCoffeeShop` JSON-LD structured data.
- Reservation form opens WhatsApp with a prefilled message (no server/database). State that a booking counts only after staff confirm.
