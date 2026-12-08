# Branch-aware implementation plan — Client Revision 03

## 0. Branch revalidation (completed remotely; repeat locally)
Repository: `kartikey-dev/theultimatepath`

- Branches found: `development`, `main`.
- Both branch refs pointed to `a085cfa49f70b93087018b514c71be5af16ba9d0` at review time (2026-12-03).
- PR #1, “Rebuild The Ultimate Path portfolio with WebP assets, tarot showcase, … media feeds, NGO outreach, and enquiry form”, is **merged** into `main` on 2026-12-03.
- Latest branch is no longer the old single-page baseline. It has a modular multi-route architecture and a comprehensive asset/content/test system.
- Existing files to extend include `lib/content.ts`, `lib/assets.ts`, `lib/site-config.ts`, `components/home/*`, `components/about/*`, `components/shared/disclaimer.tsx`, `app/globals.css`, and route files.

Before local changes:
1. `git fetch origin`
2. `git status --short --branch`
3. Confirm local branch is `development` and compare `HEAD` to `origin/development`.
4. Create `feat/client-content-celestial-theme` from the latest `origin/development` (use another non-conflicting name if it exists).
5. Do not reset or overwrite uncommitted work.

## 1. Current implementation map

### Routes
- `app/page.tsx` — homepage composition.
- `app/about-archana/page.tsx` — About page.
- `app/consultations/page.tsx` — consultation detail and enquiry form.
- `app/media/page.tsx` — media hub.
- `app/connect/page.tsx` — contact and enquiry.
- `app/privacy/page.tsx` — existing privacy page; client policy is still pending.
- `app/disclaimer/page.tsx` — existing disclaimer page; preserve.

### Data and reusable components
- `lib/content.ts` — `HOME_CONTENT`, `ABOUT_CONTENT`, `CONSULTATIONS_CONTENT`, FAQ and copy.
- `lib/assets.ts` — typed WebP asset manifest and galleries.
- `lib/site-config.ts` — navigation, contacts, social profiles, `TAROT_DISCLAIMER`.
- `components/home/hero.tsx` — renders `HOME_CONTENT.hero`.
- `components/home/introduction.tsx` — current practice intro.
- `components/tarot/tarot-showcase.tsx` — current tarot explanation/showcase; inspect exact current content and decide whether to replace/extend to satisfy “How Does Tarot Help You?”.
- `components/graphics/parallax-tarot-band.tsx` — current “Reflective Spread” / “Quiet Guidance” band rendered from `app/page.tsx`.
- `components/home/meet-archana.tsx`, `components/about/archana-story.tsx` — About preview and full biography.
- `components/home/community-preview.tsx`, `components/about/values-gallery.tsx` — Nature & Community preview and detail.
- `components/home/faq-preview.tsx`, `lib/content.ts` — FAQ display and data.
- `components/shared/disclaimer.tsx`, `app/disclaimer/page.tsx`, `lib/site-config.ts` — disclaimer source. Preserve exact copy.
- `components/shared/enquiry-form.tsx`, `components/home/final-enquiry.tsx`, `app/connect/page.tsx` — current enquiry and contact actions.
- `components/brand/brand-wordmark.tsx`, `components/graphics/arcana-emblem.tsx`, `app/icon.svg` — brand mark and favicon.
- `tests/unit/*`, `tests/e2e/site.spec.ts`, `.github/workflows/ci.yml` — existing test/CI setup.

## 2. Required client content and section mapping

### Homepage hero
Replace current hero copy with exact client content:
- `THE ULTIMATE PATH`
- `Discover Yourself. Heal Within. Transform Your Life.`
- Service line: `Tarot Numerology Astrology Vastu Energy Healing Spiritual Counselling`
- Paragraph: `Every soul has a story, every life has a purpose, and every challenge carries an opportunity for transformation. At The Ultimate Path, we guide you towards clarity, healing, balance and the wisdom to create a more meaningful life.`

Keep CTA links functional and aligned with current routes. Do not imply guaranteed healing or outcomes.

### Golden Universe
- Retain this as an image-led / visual theme section.
- Apply the client’s supplied celestial lotus art direction and updated palette.
- Use supplied/approved WebP art only. Keep text readable and avoid heavy background image payloads.

### The Practice
- Update image to the most relevant approved client consultation image from the current `lib/assets.ts` manifest.
- Preserve meaningful alt text, responsive sizing, lazy loading below the fold.

### Understanding Tarot / How Does Tarot Help You?
Replace the existing Tarot explanation with the exact full copy in `CLIENT_CONTENT_SOURCE_OF_TRUTH.md`.
- Remove any card-by-card tarot descriptions from this area.
- Replace its image with an approved client image appropriate to reflection/consultation, not an unrelated generic stock image.
- Do not create a second “How Tarot Impacts Us” section; client explicitly says remove it.

### Quiet Guidance
Replace the existing band copy with:
`I listen to your story, understand your energies, explore your life's patterns and guide you with compassion-because your journey deserves more than answers; it deserves understanding.`
Brand line: `THE ULTIMATE PATH`
Tagline: `A journey of understanding, healing and transformation.`

### Reflective Spread
Retain a distinct Reflective Spread section, but update its copy/content to client-approved content and do not duplicate Quiet Guidance. Inspect `ParallaxTarotBand` current props and separate/rename the relevant homepage modules cleanly.

### About Archana
Update both homepage preview and `/about-archana` from the supplied full biography in `CLIENT_CONTENT_SOURCE_OF_TRUTH.md`.
- Keep full text readable in paragraphs, not a single dense block.
- Use current approved portrait/gallery assets from `lib/assets.ts`.
- Preserve the existing media link/featured podcast if still relevant.
- Do not add unverified qualifications or years of experience.

### Nature & Community
Replace the current `ABOUT_CONTENT.values` and homepage `HOME_CONTENT.community` prose with the full client-supplied text “Beyond Spirituality – A Heart for Humanity”.
- Do not remove the existing client-supplied community gallery.
- Do not add NGO name, specific event date, impact numbers or claims beyond the supplied copy.
- The Children’s Day paragraph is client-supplied; pair only with a photo the client confirms is from that event. If the current community photos cannot be confirmed as Children’s Day imagery, use them in a general community gallery with captions that do not assert the event/date.
- Keep the closing signature “– The Ultimate Path”.

### FAQ — question 3
In `lib/content.ts`, update exactly the third FAQ item to:
Question: `What Should You Expect from a Consultation?`
Answer: use the full answer verbatim from `CLIENT_CONTENT_SOURCE_OF_TRUTH.md`, including the five bullet benefits and final sentence.
Keep other FAQ items unless another client note explicitly changes them.

### Consultation formats
The notes specify consultations are available online and offline. Surface this clearly in the consultation page and/or a consultation format block.
Do not invent fees, durations, timings, booking slots, or payment details.

### Contact / WhatsApp / email
- Client note requests WhatsApp in place of Call CTA, with phone numbers. Current `lib/site-config.ts` says both phone numbers have `whatsappConfirmed: false`.
- Ask/record client confirmation before changing these into `wa.me` links. Until confirmed, preserve call fallbacks and mark WhatsApp as a blocker; do not publish a fake WhatsApp action.
- Handwritten email looks like `jaidevarchana1@gmail.com`; verify spelling/permission with client before adding it to public UI or schema.
- Do not break the current enquiry form/API, consent, or privacy handling.

### Privacy and disclaimer
- Privacy policy content will be provided by the client later. Keep existing privacy route from being presented as final client-approved policy; label as pending/draft internally or remove from nav/CTA until approved, without inventing legal content.
- Leave disclaimer exactly as it is. Before and after change, compare `TAROT_DISCLAIMER` and the rendered disclaimer text. No copy edits, no deletion, no replacement.

## 3. Visual design direction

The lotus/sacred-geometry image supplied on 2026-12-01 is the new visual reference. This client direction supersedes the earlier forest-green/rose-only design instruction.

Suggested tokens (sample from the artwork; refine by sampling actual image pixels and contrast testing):
- `--color-celestial-ink: #130D1B` (deep background)
- `--color-plum: #2A1738` (primary dark surface)
- `--color-violet: #6B3B78` (brand violet)
- `--color-lotus: #B85B91` (lotus pink)
- `--color-gold: #D5AE62` (antique gold)
- `--color-ivory: #F6EFE3` (warm light surface)
- `--color-muted: #BFB1C3` (muted text on dark)
- `--color-line: rgba(213,174,98,.28)` (subtle borders)

Typography:
- Preserve the current `next/font` setup and inspect current loaded fonts before replacing.
- Suggested pairing: Playfair Display or Cormorant Garamond for display; Montserrat or DM Sans for body/UI.
- Use the current brand wordmark component and SVG mark where possible; replace the old emblem artwork only with a client-approved logo asset or recreate it as clean SVG.
- Gold is an accent, not long-form text color on light backgrounds. Ensure body text contrast.
- Use the lotus reference as a hero/Golden Universe art element; avoid repeating it as an overwhelming background on every section.
- Use subtle sacred-geometry line motifs, controlled glow, and restrained motion; honour reduced-motion.

## 4. TDD and implementation sequence

1. Baseline: tests, build, typecheck, lint, asset scan; capture desktop/mobile screenshots.
2. Add/adjust tests for hero text, FAQ Q3 exact content, tarot help copy, About content, community content, online/offline format, contact CTA states, privacy pending state, and unchanged disclaimer.
3. Update typed content modules first.
4. Update section components and homepage composition; avoid duplicating sections.
5. Update About and consultation routes.
6. Update contact CTA only after WhatsApp confirmation.
7. Update brand assets/logo/favicon after official logo asset is found and approved.
8. Run tests, lint, typecheck, production build, Playwright and accessibility checks.
9. SEO/GEO is already present in current branch: do not broaden/rebuild it in this content/design pass. Only fix metadata/image paths directly made stale by these changes.

## 5. Acceptance criteria
- All client-provided copy is rendered in the intended section without omissions or accidental paraphrasing.
- FAQ question 3 and full answer match the supplied source exactly.
- Existing disclaimer is byte-for-byte unchanged in its source constant and visibly unchanged.
- Privacy policy is not represented as final until client text arrives.
- Current route structure, enquiry form/API, podcast, social links, mobile navigation and galleries continue working.
- The homepage contains one clear instance of each requested section; “How Tarot Impacts Us” is removed.
- Online/offline consultation availability is stated without fabricated scheduling/pricing.
- WhatsApp CTA is only enabled after number confirmation; email is only published after spelling/permission confirmation.
- Lotus theme is coherent across Home, About, Consultations, Media and Connect.
- All active raster assets remain WebP.
- No direct edits to `main`; no production deployment.
