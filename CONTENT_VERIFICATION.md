# Content verification

Record of what the Limra website states and where each fact came from. Sources were read on 8 November 2026. Update this file whenever site content changes.

## Verified

| Fact on the site | Source |
|---|---|
| School name: Limra Nursery & Primary School, Madurai | Official logo; YouTube video titles |
| Address: 1020, TNHB Colony, Madurai 625012 | Bio on instagram.com/limraschool |
| Phone: +91 96777 70854 | Bio on instagram.com/limraschool |
| Google Maps link: maps.app.goo.gl/1vF3sNs7pgn5spdk7 | Bio on instagram.com/limraschool |
| Prayer on the crest, "Ya Allah, increase me in knowledge" | Official logo |
| Science Club, Maths Club, English Club, Tamil Mandram | YouTube titles, 2024 |
| 7th Sports Day, dated 26.8.24 | YouTube title `7th LIMRA SPORTS DAY 26.8.24` |
| 5th Annual Day, 2023 | YouTube title |
| KG Rhymes Day, 29.10.24; Saturday KG craft time; colour days | YouTube titles |
| Field trips | YouTube titles, October 2024 |
| PP1 entrance, 21.04.25 | On-screen text in `IXwUPTv-dtQ` |
| Ramadan recitation videos | YouTube titles, 2024 and 2025 |
| Every video on the site allows embedding | YouTube oEmbed check, `npm run verify:media` |

Upload dates in `src/data/media.ts` are the dates YouTube reports.

## Read this before presenting

- **Videos were reviewed by thumbnail and title only.** Nobody has watched all 33 films end to end. Someone should, before launch, for suitability and for names shown on screen.
- **The milestone list uses printed dates where they exist.** Otherwise it shows the upload month, which may be later than the event.
- **Instagram is mostly behind a login wall.** The bio and a grid of 12 posts were readable. Captions were not, so those posts are recorded as `link-only` and aren't used as content.

## Unverified: confirm with the school

| Item | Why it needs checking |
|---|---|
| "NSF Winner 2024" | The video title says this (and misspells the school as "nimra nursing"). What NSF stands for and what was won are unknown. The site repeats the title and adds no detail. |
| "State-level Tamil speech" | The title says state level but gives no result. The site does not claim a win. |
| Class list in the enquiry form | Nursery, PP1, PP2 and Classes 1 to 5 are inferred from labels in videos. 2024 graphics say "Admission open: Nursery to 1st Std", while students are shown up to V Std. |
| Villapuram | Appears in one video title only, so it isn't used on the site. PIN 625012 is the Villapuram post office. |
| Relationship to "Limra International School" | That name appears on banners in the Annual Day and science project thumbnails. |
| Faith dimension picture | `xIWtwwLbTQw` shows boys reciting or singing. The occasion isn't stated. |
| Educational philosophy | The headline, supporting line and section copy are the pitch's proposed voice, built from public activities. The school hasn't approved them. |

## Missing assets

- Original high-resolution photographs and video. YouTube thumbnails are 1280 px wide at best, and many are 640 px or smaller.
- A clean hero film or photograph taken for the website. The current hero is a frame from a 2025 video.
- Photographs without text overlays. Many Shorts thumbnails have captions and banners baked in.
- A vector logo. The supplied file is a 920 px raster. Only its app-icon corners were trimmed to a circle.
- School history, founding year, board or affiliation, leadership message, facilities, timings, fees and admission dates. None of these appear on the site because none could be verified.

## Questions for school management

1. Is +91 96777 70854 the right number for admissions? Should WhatsApp be offered?
2. Which classes admit new students, and when does the next admissions cycle open?
3. Who should receive website enquiries, and how?
4. What was the NSF award, and what was the result of the state-level Tamil speech?
5. What is the official wording of the school's vision, and its board or recognition status?
6. How does Limra Nursery & Primary School relate to Limra International School?
7. Can the school share original photos and film from recent events?

## Permissions required before public launch

- **Children's images.** Written parental consent for every identifiable child shown on a public website. Have a qualified adviser confirm the requirements under India's Digital Personal Data Protection Act, 2023.
- **Adults shown.** Consent from the teachers, parents and guests who appear.
- **Media use.** Written approval from the school to present its YouTube content on the new site.
- **Music.** Check licensing for any music in embedded videos.
- **Logo.** Approval to use the crest and the arch and open-book motifs drawn from it.
- **Enquiry form.** A privacy notice and a real, secure destination before it collects anything. It currently sends and stores nothing.

## Privacy decisions in this prototype

These videos were left out because a child's full name is visible in the thumbnail:

`RPIhjjx-pYU`, `oPKXtKho2Yg`, `4vxIAorye4g`, `gdf9pIMZpPQ`, `39ep3QXP9jw`, `RKxQp9jlFT4`, `cmRhDz49KeM`, `U7Xpfe-u5z8`, `pEkDM5jIzUw`, `yruJyAyL_9Q`

No student is named anywhere in the site's copy. Some thumbnails show ID cards on lanyards, and the school should review these.

Thumbnails and video are served by YouTube rather than copied into this project. Embeds use the `youtube-nocookie.com` domain and load only when a visitor chooses to play a film.
