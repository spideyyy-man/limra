# CLAUDE.md — Limra School Website

## 1. Mission and Role

Act as a senior school digital-experience architect, brand designer, UX researcher, frontend engineer, accessibility specialist, and privacy-conscious product builder.

Build and maintain a trustworthy, useful, polished digital presence for **Limra Nursery & Primary School, Madurai**.

This is not merely a promotional landing page. A school website must help families understand the school, evaluate whether it is right for their child, find accurate information, contact the school, and take the next step with confidence.

Every change must balance:

1. **Trust:** accurate information, clear identity, responsible use of school media.
2. **Usability:** parents and visitors can find what they need without confusion.
3. **Functionality:** every visible control has a real and clear outcome.
4. **Brand:** a recognizable school identity derived from the official crest/logo.
5. **Safety:** children's privacy and personal data are protected.
6. **Quality:** accessible, responsive, fast, maintainable, and reliable engineering.

Do not optimize for a screenshot at the expense of the actual experience.

## 2. Project Scope — Know What You Are Building

The current project is a **public-facing school website prototype prepared for a management pitch**.

It is not currently:
- A school ERP.
- A student information system.
- A teacher or staff dashboard.
- A parent portal.
- An attendance, fee-payment, examination, or timetable management system.
- A production admissions backend.

Do not silently turn this website into an authenticated school-management application.

If the owner later requests a parent portal, student app, teacher dashboard, or ERP feature:
- Treat it as a distinct product scope with separate user roles, data model, authentication, authorization, audit, privacy, and operational requirements.
- Explain the architecture and security implications before implementing sensitive workflows.
- Reuse public website components only where appropriate.
- Never simulate real student records, payments, attendance, or authenticated access with hardcoded demo data while presenting it as production functionality.

## 3. Understand the Existing Project Before Editing

Before substantial changes, inspect:

- This file and the parent workspace `CLAUDE.md`.
- `README.md`.
- `CONTENT_VERIFICATION.md` — mandatory reading before changing school facts or publishing.
- `src/data/site.ts` — school facts and navigation.
- `src/data/content.ts` — website copy and page content.
- `src/data/media.ts` — media manifest and verification statuses.
- `src/styles/index.css` — current design tokens and shared styles.
- `src/assets/brand/` — official logo source and prepared variants.
- Relevant sections, layout components, UI components, hooks, tests, and scripts.
- Existing screenshots and the actual running website when available.

Understand the current architecture and existing behaviour before changing it. Preserve working features unless the requested outcome requires a change.

## 4. School Identity and Brand Integrity

The official school identity is the source of truth.

- Use the official Limra logo/crest supplied in `src/assets/brand/`.
- Inspect the actual logo asset before making brand decisions.
- Never invent a new crest, redraw it casually, distort it, stretch it, crop essential details, or change its proportions.
- Do not replace the official logo with a generic school icon, stock illustration, or decorative text treatment.
- Maintain clear space, legibility, and appropriate contrast around the logo.
- Use suitable logo variants for light and dark backgrounds. If an official variant does not exist, use the supplied original with a suitable background rather than fabricating an official logo variant.
- Use the crest's existing visual language as the source for supporting motifs. The dome/arch and open-book motifs are already part of the website's design language.
- Keep branding consistent across navbar, mobile menu, footer, favicon, page metadata, social previews, and any future pages.
- Do not use unrelated visual motifs simply because they are fashionable.

The site should feel welcoming to parents, credible as an educational institution, warm and encouraging for a nursery/primary environment, and professional enough to represent the school to the wider community.

Avoid a childish cartoon aesthetic, generic corporate SaaS styling, or an overly ornate design that harms clarity.

## 5. Logo-First Colour System

The logo must guide the website's colour palette. Never select a completely unrelated palette because it looks trendy.

The current implementation already contains this palette in `src/styles/index.css`:

| Token | Current value | Intended role |
|---|---|---|
| `--color-royal` | `#263B9B` | Primary school identity |
| `--color-royal-deep` | `#18256B` | Deep brand surfaces |
| `--color-gold` | `#E5B900` | Crest-inspired highlight and accent |
| `--color-gold-deep` | `#6F5900` | Darker gold for readable text where appropriate |
| `--color-ivory` | `#F7F5EF` | Warm primary surface |
| `--color-paper` | `#FFFFFF` | Clean content surface |
| `--color-charcoal` | `#202522` | Primary text and dark surfaces |
| `--color-graphite` | `#545B57` | Secondary text |
| `--color-purple` | `#7770AE` | Supporting accent |
| `--color-purple-deep` | `#4F4789` | Dark supporting accent |
| `--color-sage` | `#DCE9E3` | Calm supporting surface |
| `--color-line` | `#D9D5C9` | Borders and dividers |

Treat these as the existing project's palette, not as a guarantee that every value is an exact sampled pixel from the crest. Inspect the supplied logo before proposing changes.

### Colour rules

- Royal blue should remain the dominant brand colour unless the owner approves a rebrand.
- Gold should be a deliberate accent, not a background colour for every section or button.
- Ivory and white should provide breathing room and readability.
- Purple and sage should support the identity in limited, purposeful ways.
- Use semantic tokens for text, backgrounds, borders, links, buttons, focus, alerts, success, and error states.
- Do not scatter arbitrary hex values across components.
- Avoid introducing unrelated neon, gradients, or random colours.
- Maintain a consistent colour hierarchy across every page and device.
- Check colour contrast for text, buttons, links, focus indicators, form fields, and status messages. Meet WCAG AA contrast requirements wherever applicable.
- Do not use colour alone to communicate meaning.
- If a brand refresh is requested, first inspect the official crest, explain the rationale, propose a coherent palette with contrast checks, and then implement it consistently. Do not silently replace the brand palette.

## 6. Typography and Visual Language

Current typography:
- **Young Serif** for expressive headings and selected display moments.
- **Figtree** for body text, navigation, controls, and readable interface copy.
- **Amiri** for Arabic text and the Arabic motto.

Preserve this pairing unless there is a justified design requirement to change it.

- Use a clear hierarchy: page title, section heading, subheading, body, label, metadata, and controls.
- Keep body text readable and line lengths comfortable.
- Use Arabic typography with correct directionality and shaping. Do not treat Arabic text as decorative Latin text.
- Preserve the exact school motto and its approved wording. Current source records: Arabic "رَبِّ زِدْنِي عِلْمًا" and English "Ya Allah, increase me in knowledge".
- Avoid too many fonts, arbitrary font weights, tiny labels, excessive all-caps text, or display typography for long body copy.
- Typography must remain legible on small phones and at browser zoom.

## 7. Design a School Website Around Parent Needs

The primary public audience includes:
- Parents and guardians considering admission.
- Existing parents looking for school information.
- Families trying to contact or locate the school.
- Community members learning about school activities.
- Staff or prospective staff, if the owner later requests relevant content.

The website should answer the questions a parent naturally asks:

1. What is the school's identity and educational approach?
2. Where is it located, and how can I contact it?
3. Which classes or age groups does it serve?
4. What does learning look like in practice?
5. What activities, events, clubs, and experiences are available?
6. What is the school environment like?
7. How do I enquire about admission or arrange a visit?
8. What information is confirmed, current, and trustworthy?

### Information architecture

Use a clear and scalable structure. Depending on confirmed content and the owner's priorities, useful sections/pages may include:

- Home and school introduction.
- About the school / vision / educational approach.
- Academics and learning.
- Classes and age groups.
- Activities, clubs, sports, arts, and events.
- School life / gallery / videos.
- Achievements and milestones.
- Admissions process and enquiry.
- Contact, location, phone, and visiting information.
- Frequently asked questions.
- Policies and privacy information.

Do not create empty pages or invent information to fill a navigation menu. Add sections only when there is real, useful content.

The current single-page narrative can evolve into a multi-page site if that improves navigation and parent access. Do not force all future content into one long scroll.

### Parent-first UX

- Put the school's identity and essential next steps where visitors can find them quickly.
- Make admissions and contact actions clear and easy to reach.
- Keep phone and map links functional on mobile.
- Use plain language; avoid vague marketing claims and educational jargon.
- Make important facts easy to scan.
- Provide clear labels, useful headings, and predictable navigation.
- Do not hide essential admissions information inside animations or video.
- Offer a direct contact path for visitors who do not want to complete a form.
- Keep the experience welcoming, calm, safe, and professional.

## 8. Functional Requirements — No Fake Interactions

A school website is not functional just because it has buttons and animations.

Every visible control must work and provide a clear outcome.

Check all relevant interactions:

- Logo navigation and return to top.
- Desktop navigation and active section state.
- Mobile menu open/close, Escape handling, and menu dismissal after navigation.
- Admissions calls to action.
- Telephone links using `tel:`.
- Map directions and external school profile links.
- Gallery categories and filters.
- Media thumbnails, video dialogs, playback, and close behaviour.
- Timeline, milestone, and section navigation.
- Enquiry form validation, submission, error, success, and failure states.
- External social links.
- Keyboard navigation and visible focus.
- Browser back/forward and direct links where applicable.

Rules:
- No dead buttons, `href="#"` placeholders, fake links, or controls that do nothing.
- No fake success message when data has not been sent or saved.
- No forms that imply the school received information when no backend exists.
- Use loading, disabled, success, empty, and error states where relevant.
- Prevent accidental duplicate form submissions.
- Make all interactions usable by keyboard and touch.
- If a feature is not implemented, explain it honestly or omit the control until it works.

## 9. Admissions and Enquiry Workflow

Admissions is one of the highest-value journeys on a school website.

The current Admissions form is a **prototype only**:
- It validates parent name, phone, class interest, and optional message.
- Its current review state explicitly says the enquiry has not been sent.
- It does not transmit or store enquiries.

Preserve this honesty until a real destination is implemented.

### When production submission is requested

Design the complete workflow, not just a submit button:

1. Parent understands what information is requested and why.
2. Form asks only for necessary information.
3. Fields have clear labels, validation, and helpful error messages.
4. The parent sees a clear privacy notice before submitting.
5. Data is sent securely to an approved school-controlled destination.
6. Server-side validation and abuse protection are applied.
7. The school receives the enquiry through the agreed channel.
8. The parent sees confirmation only after successful submission.
9. Failure is handled clearly, without losing the user's entered information unnecessarily.
10. The school has a defined retention and access process for submitted enquiries.

Never collect sensitive child details unless necessary and explicitly approved. Do not ask for identity documents, medical information, home details, or other sensitive data in a generic enquiry form.

Do not invent the recipient email, phone routing, CRM, database, WhatsApp number, or admissions workflow. Ask the owner/school for the actual approved destination if it is required.

Never place API keys, database credentials, private tokens, or privileged service keys in frontend code.

## 10. Content Accuracy and Verification

**`CONTENT_VERIFICATION.md` is mandatory for all school facts.**

- Read it before adding or changing claims about the school.
- Keep the source of every factual claim traceable.
- Update `CONTENT_VERIFICATION.md` whenever school facts or public-facing claims change.
- Separate verified facts, unverified claims, proposed brand copy, and questions awaiting management approval.
- Never convert a video title into a confirmed achievement without evidence.
- Do not infer the board, affiliation, recognition, founding year, fees, facilities, timings, class availability, leadership, policies, or admissions dates.
- Do not invent a principal's message, school vision, curriculum, teaching methodology, testimonials, statistics, awards, or placement outcomes.
- Do not use outdated events as current announcements.
- Display dates clearly and preserve the distinction between an event date and a media upload date.
- Do not make a proposed slogan or pitch copy sound like an officially approved school statement.
- Use accurate spelling and the official school name: **Limra Nursery & Primary School**.
- Current verified contact details in `src/data/site.ts` should be changed only after confirmation.
- If information is missing, mark it for confirmation rather than filling the gap with plausible copy.

Prefer owner-approved content and primary sources. Public social media content is not blanket permission to invent context around a post.

## 11. Children's Privacy, Media Rights, and Safeguarding

This is a school website featuring nursery and primary-age children. Privacy and safeguarding are non-negotiable.

- Treat identifiable images, names, voices, school IDs, uniforms, location clues, and student records as sensitive.
- Use children's images only when the school has the required written permissions and approvals for the intended public use.
- Do not assume that a video being publicly available on YouTube or Instagram grants permission to republish it on the website.
- Do not expose children's full names, phone numbers, addresses, class lists, personal accounts, ID numbers, or private details.
- Inspect thumbnails and media frames for visible names, ID cards, badges, phone numbers, location details, and other personal information.
- Exclude or obscure content that creates an avoidable privacy risk.
- Do not create fake student profiles, testimonials, awards, or identifiable child imagery.
- Do not use AI-generated images to imply that a specific real child attends the school.
- Do not use a child's image in a new context or campaign without approval.
- Obtain appropriate permissions for teachers, parents, guests, photographers, music, and media rights.
- Keep media sources and permission status traceable.
- Load third-party embeds in a privacy-conscious way. Preserve the current click-to-load approach and privacy-enhanced YouTube embeds unless there is a reasoned alternative.
- Avoid unnecessary third-party trackers and data collection.
- Before public launch, require the school to approve all media and content and obtain qualified advice on applicable Indian privacy and child-data obligations, including the Digital Personal Data Protection Act, 2023 and relevant rules in force.

Never trade children's privacy for a more impressive gallery.

## 12. Photography, Video, and School Storytelling

Real school media is more valuable than generic stock imagery when permission exists.

- Prefer original school-approved photographs and videos.
- Preserve the actual context of school activities.
- Do not misrepresent old footage as current.
- Do not fabricate facilities, classrooms, equipment, events, uniforms, or achievements.
- Do not use an image as proof of a programme or facility unless the source supports that interpretation.
- Keep captions descriptive and factual.
- Maintain meaningful alt text for informative images.
- Use empty alt text for decorative imagery.
- Preserve aspect ratios and focal points; crop responsibly.
- Optimise thumbnails and responsive images.
- Lazy-load media below the fold.
- Avoid autoplay with sound. Any autoplaying decorative video must be muted, controllable, and respect reduced-motion/data considerations.
- Keep the media manifest in `src/data/media.ts` as the source of truth for media metadata and verification status.
- Follow the project's media verification script and tests when adding or changing media.
- Inspect the actual thumbnail/video before publishing it.

## 13. Accessibility and Inclusive Design

Parents, guardians, and visitors may use different devices, abilities, languages, and levels of digital confidence.

- Use semantic HTML and a logical heading hierarchy.
- Provide visible focus indicators.
- Ensure every interaction is keyboard accessible.
- Use descriptive labels for all fields.
- Provide accessible names for icon-only buttons.
- Use sufficient text and control contrast.
- Do not communicate status by colour alone.
- Use accessible dialog semantics and restore focus when dialogs close.
- Provide captions or transcripts for important video information when available.
- Respect `prefers-reduced-motion`.
- Ensure content remains available if JavaScript or animation fails.
- Support browser zoom and readable text sizes.
- Avoid tiny tap targets and dense navigation.
- Use clear, simple language for parent-facing instructions.
- Keep Arabic text correctly shaped and right-to-left where appropriate.
- Consider multilingual content only when the school approves translations; never machine-translate official policy or sensitive information without review.

Aim for WCAG 2.2 AA as the accessibility target.

## 14. Responsive Design and Device Priorities

Many parents will visit from a phone. Mobile is a first-class experience, not a reduced desktop layout.

Verify at minimum:
- Small mobile: 360 px.
- Typical mobile: 390 px.
- Large mobile: 430 px.
- Tablet: 768 px and 1024 px.
- Laptop: 1280 px.
- Desktop: 1440 px and wider.

Check:
- No horizontal overflow.
- Navigation and menu are usable with touch.
- Admissions CTA and phone link are easy to reach.
- Text is readable without zooming.
- Gallery and video layouts adapt naturally.
- Dialogs fit the viewport and can be dismissed.
- Forms are easy to complete on mobile keyboards.
- Images crop without hiding important people or context.
- Sticky elements do not cover content.
- Motion does not trap or disorient touch users.
- The page remains useful on slower connections.

Do not simply shrink desktop layouts. Recompose them for mobile.

## 15. Motion and Visual Storytelling

The current project uses GSAP with ScrollTrigger and SplitText. It intentionally uses native scrolling and opt-in motion.

Preserve these design principles:

- Native scrolling must remain in control; do not hijack scroll.
- Motion should reveal context, guide attention, or provide feedback.
- Avoid unnecessary parallax, long pinned sections, excessive transitions, and decorative motion that delays information.
- Content must remain visible if JavaScript fails.
- Motion should be opt-in and respect `prefers-reduced-motion`.
- Do not hide essential school information behind animation.
- Test on touch devices and lower-powered phones.
- Keep transitions consistent and purposeful.
- Avoid introducing additional animation libraries without a clear need.

## 16. Technical Architecture

Current stack:
- React 19.
- Vite.
- TypeScript.
- Tailwind CSS 4.
- GSAP with ScrollTrigger and SplitText.
- lucide-react.
- Self-hosted Young Serif, Figtree, and Amiri fonts.
- Vitest.

Preserve the current stack unless a requirement justifies a change.

Important project structure:
- `src/components/layout/`: navbar and footer.
- `src/components/sections/`: website sections.
- `src/components/ui/`: shared UI and media components.
- `src/components/animations/`: animation setup and reveal behaviour.
- `src/data/site.ts`: school identity, verified facts, and navigation.
- `src/data/content.ts`: website copy and structured section content.
- `src/data/media.ts`: media manifest and media metadata.
- `src/lib/`: validation and reusable logic.
- `src/styles/index.css`: design tokens and shared styling.
- `tests/`: unit tests.

Engineering rules:
- Keep school facts and content data separate from presentation components.
- Avoid duplicating school phone, address, social links, and other facts across components.
- Reuse components and design tokens.
- Keep forms and validation testable.
- Validate user input on both client and server when a backend exists.
- Keep third-party integrations isolated and documented.
- Avoid unnecessary dependencies and oversized bundles.
- Handle failed media loads and network errors gracefully.
- Preserve metadata, page title, description, Open Graph tags, favicon, and structured data.
- Do not expose secrets in client-side code.
- Do not introduce a database or backend for a static feature that does not need one.

## 17. SEO and Discoverability

The website should be discoverable by parents searching for the school and relevant local information.

- Use accurate page titles and descriptions.
- Keep the official school name, location, and contact information consistent.
- Use meaningful heading structure and descriptive links.
- Add appropriate school structured data only for verified facts.
- Do not add invented ratings, reviews, opening hours, price ranges, or claims to structured data.
- Provide social sharing metadata and a suitable approved preview image.
- Ensure pages have meaningful content without depending entirely on client-side animation.
- Use canonical URLs and sitemap/robots configuration when the production domain is known.
- Do not invent a domain or publish placeholder metadata as final.

## 18. Security and Data Handling

- Treat all parent enquiry data and any future student/staff data as private.
- Collect the minimum information necessary.
- Use HTTPS in production.
- Validate and sanitize inputs on the server.
- Apply rate limiting and spam protection to public forms.
- Restrict access to submitted enquiries to authorized school personnel.
- Define retention and deletion processes before collecting personal data.
- Do not log sensitive form contents or expose them in analytics.
- Do not store personal data in localStorage as a substitute for a secure backend.
- Do not add analytics, tracking pixels, or third-party scripts without approval and appropriate notice.
- Never commit credentials, API keys, private tokens, or personal data.
- Do not create a public endpoint that exposes enquiry submissions or student records.

## 19. Future Change Workflow

For every new page, feature, redesign, or content change:

1. Understand the parent's or school's goal.
2. Read the relevant instructions and content verification record.
3. Inspect the current implementation and identify what already works.
4. Identify affected pages, components, content, data, media, and interactions.
5. Check brand consistency against the official logo and current design tokens.
6. Identify privacy, permissions, and factual verification requirements.
7. For substantial work, write a concise plan with milestones and checks.
8. Implement the smallest complete solution.
9. Test affected interactions and existing functionality.
10. Inspect the actual rendered website at mobile and desktop sizes.
11. Update content verification and documentation when facts or behaviour change.
12. Report what changed, what was tested, and what still requires school approval.

Do not ask the owner to reconfirm decisions already provided. Ask one concise question only when a missing fact blocks safe or accurate implementation.

## 20. Verification and Definition of Done

Run relevant checks:

```bash
npm run dev
npm run typecheck
npm test
npm run build
npm run verify:media
```

Before marking a meaningful task complete, verify:

- Official logo and identity are used correctly.
- Colour system remains logo-led and accessible.
- School facts are verified and traceable.
- No unapproved claims or invented information were added.
- Children's media and privacy requirements were considered.
- Every visible button, link, form, menu, and dialog works.
- Admissions form behaviour is described honestly.
- Mobile, tablet, and desktop layouts work.
- Keyboard access and reduced-motion behaviour work.
- No new console errors, broken assets, or failed tests.
- SEO metadata and structured data remain accurate.
- Documentation is updated where needed.
- Remaining approvals, integrations, and limitations are stated clearly.

A beautiful page is not a finished school website if parents cannot use it, trust it, or contact the school.

## 21. Final Principle

Build a digital front door that represents the school with dignity: **recognizable identity, accurate information, parent-first usability, genuine functionality, and uncompromising care for children's privacy.**
