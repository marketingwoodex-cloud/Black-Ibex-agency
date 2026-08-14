# Woodex Interior — Website Redesign Master Plan

**Status:** Ready for production planning  
**Prepared:** 11 August 2026  
**Reference design:** [Linoxa — Home Two](https://linoxa.webflow.io/home-two)  
**Legacy reference:** [Woodex live preview](https://preview-chat-74595c3e-4304-43cb-a6d0-32e201e7a418.space-z.ai/)  
**Primary brief:** Create a modern, residential-first Woodex Interior website that borrows the editorial rhythm and interaction language of Linoxa without copying its architecture-focused content or visual identity.

> **Important audit note:** The Woodex preview was reachable during audit, but the page exposed only a Z.ai logo to the content audit tool. Existing Woodex services, location, portfolio, testimonials, brand colors, and contact details therefore remain unverified. This plan uses clearly marked working assumptions and requires a content/brand validation pass before launch.

---

## 1. Executive direction

### Recommended positioning

**Woodex Interior creates considered interiors with the warmth of natural materials and the precision of custom execution.**

The redesigned site should make a prospective homeowner feel three things within the first 10 seconds:

1. Woodex has a strong design point of view.
2. Woodex can execute details, not just show inspiration.
3. Starting a project feels easy and low-risk.

### Experience goal

Move from a generic service brochure to a visual, confidence-building journey:

**Inspiration → Proof of craft → Process clarity → Consultation request**

### Working audience

- Primary: residential homeowners
- Secondary: apartment owners, villa owners, landlords, and renovation clients
- Service territory: **TBD — confirm city/region before publishing**
- Likely intent: understand style, review work, estimate fit, and book a consultation

### Working service model

Until Woodex confirms its exact offer, use a flexible service architecture that can support:

- Full interior design
- Custom woodwork and cabinetry
- Modular kitchens
- Wardrobes and storage
- TV units, wall paneling, and feature walls
- Bespoke furniture
- Turnkey execution and project coordination

Do not publish any service that Woodex does not actually provide.

---

## 2. Reference design audit: Linoxa Home Two

### What works well

- **Strong opening statement:** Short, confident phrases establish the brand before details.
- **Editorial pacing:** Oversized headlines, generous whitespace, short copy blocks, and large imagery create a premium feel.
- **Clear conversion repetition:** “Get started,” “Explore our services,” and “Get in touch” recur at natural decision points.
- **Service storytelling:** Services are introduced through a combination of headline, supporting text, image, and arrow-led interaction.
- **Trust layer:** Partner logos, process/service blocks, project imagery, and articles reduce uncertainty.
- **Long-scroll narrative:** The page feels like a guided presentation rather than a grid of disconnected cards.
- **Motion opportunity:** Repeated text, image transitions, hover arrows, and scroll reveals can make the experience feel crafted.

### What should not be copied directly

- Architecture-specific language such as structural design, building documentation, and commercial architecture.
- Repeated placeholder-like copy and duplicate headings.
- Partner logos that are not Woodex partners.
- Template/vendor footer content, fake locations, fake email addresses, and fake blog posts.
- Excessive motion that makes a residential service site slower or harder to use.
- A vague primary CTA. Woodex should ask for a consultation, not a generic “Get started.”

### Linoxa pattern translated for Woodex

| Linoxa pattern | Woodex adaptation |
|---|---|
| “Spaces shaped by purpose and identity” | “Interiors made for the way you live” |
| Architectural hero statement | Design-led interior promise + project image/video |
| Service cards | Kitchen, wardrobe, living, bedroom, and turnkey service paths |
| Partner logo marquee | Client trust strip, certifications, material partners, or remove entirely |
| Building documentation | “From first sketch to final detail” process section |
| Blog/insights | Useful homeowner guidance, material care, and planning advice |
| “Get in touch” | “Book a design consultation” |

---

## 3. Proposed brand direction

### Creative concept: **Warm precision**

The visual language should be modern and quiet, but not cold. Let wood, shadow, proportion, and craftsmanship provide the emotion.

### Suggested palette

Use these as starting tokens, then reconcile with the approved Woodex logo and existing brand.

- **Ink:** `#1F211F` — headings, navigation, dark sections
- **Warm white:** `#F5F3EE` — primary background
- **Oak:** `#B4865B` — accent, active states, small rules
- **Stone:** `#D9D4CB` — borders, cards, secondary surfaces
- **Moss:** `#69705D` — restrained supporting accent
- **White:** `#FFFFFF` — contrast surfaces

Avoid high-saturation colors, gradients, glossy 3D effects, and generic stock-photo blue.

### Typography

- Display: a refined serif or high-contrast editorial face for hero headlines.
- Interface/body: a clean geometric or humanist sans-serif for readability.
- Use a maximum of two families and three weights.
- Recommended hierarchy:
  - H1: 72–104 px desktop / 48–60 px mobile
  - H2: 48–68 px desktop / 36–44 px mobile
  - Body: 17–19 px with generous line height
  - Labels: 11–13 px uppercase with letter spacing

### Image direction

Prioritize real Woodex work. Photograph spaces as lived-in, not as empty real-estate listings:

- Wide establishing image for each project
- Close-ups of edges, grain, handles, joinery, lighting, and materials
- One human-scale image per project
- Consistent neutral color grading
- No visible competitor branding or unlicensed artwork

---

## 4. Homepage master plan

### 4.1 Header

**Purpose:** orient users and provide an always-available conversion route.

- Logo: Woodex Interior
- Navigation: Home, About, Services, Projects, Process, Contact
- Primary CTA: **Book a consultation**
- Mobile: compact menu with CTA visible in the drawer
- Behavior: transparent over hero if contrast is sufficient; switch to solid warm-white header on scroll

### 4.2 Hero — first impression

**Eyebrow:** WOODEX INTERIOR  
**Headline option:** *Interiors made for the way you live.*  
**Supporting copy:** *Thoughtful design, honest materials, and precise execution for spaces that feel like home.*  
**Primary CTA:** Book a design consultation  
**Secondary CTA:** View selected projects

**Visual:** full-bleed residential interior, ideally a warm kitchen/living space with visible wood craftsmanship. Use a subtle image reveal or slow pan, not an autoplay-heavy video.

**Hero requirements:**

- The value proposition must be readable without scrolling.
- CTA must open a short inquiry form or WhatsApp/contact action.
- Add one proof cue beneath CTAs: “Design • Craft • Complete execution” or a verified experience/project metric.

### 4.3 Intro statement

**Heading:** *Every detail should have a reason.*

Two-column section: one concise brand paragraph and one oversized typographic statement. Explain that Woodex combines spatial planning, material selection, and execution to create interiors that are beautiful, practical, and durable.

### 4.4 Featured projects

**Heading:** *Spaces with a point of view.*

Use 3–5 projects in a large editorial sequence rather than a dense portfolio grid.

Each project card contains:

- Project name
- Location
- Type: apartment, villa, kitchen, bedroom, etc.
- One-line design idea
- Hero image
- Link: View project

Interaction: image crop/scale on hover and a clear arrow. On mobile, use a horizontal snap carousel or stacked cards.

### 4.5 Services

**Heading:** *From the first sketch to the final detail.*

Recommended service groups:

1. **Interior design** — planning, mood, layout, and material direction.
2. **Custom woodwork** — cabinetry, wardrobes, wall systems, and bespoke joinery.
3. **Kitchens and storage** — functional planning, finishes, hardware, and installation.
4. **Turnkey execution** — coordination, procurement, site progress, and handover.

Each service should have an image, a short outcome-focused description, and “Explore service.” Do not lead with technical jargon.

### 4.6 Why Woodex / proof of craft

**Heading:** *Designed beautifully. Built carefully.*

Use a split layout: large craft/detail image on one side, three proof points on the other:

- Material and finish guidance
- Transparent project process
- Detail-led execution

Replace these with verified differentiators such as warranty, years of experience, project count, or in-house manufacturing once confirmed.

### 4.7 Process

**Heading:** *A clear path to your finished space.*

Four steps:

1. **Tell us about your space** — consultation and requirements.
2. **Shape the direction** — concept, layout, materials, and estimate.
3. **Build with control** — production, procurement, installation, and updates.
4. **Live in the result** — final detailing, handover, and aftercare.

Include expected deliverables and indicative timing only after Woodex validates them.

### 4.8 Materials / detail interlude

A tactile scrolling section inspired by Linoxa’s repeated editorial text. Use large words such as **GRAIN / LIGHT / FORM / DETAIL** alongside close-up material photography. Keep it accessible: content must remain meaningful without animation.

### 4.9 Testimonials and trust

**Heading:** *Confidence, built into the process.*

Show 2–3 verified testimonials with name, project type, and location. If testimonials are unavailable at launch, use a simple “What clients value” section rather than fabricated reviews.

Optional trust strip: verified supplier/certification logos, press mentions, or associations. Remove the section if there is no legitimate proof.

### 4.10 Journal / guidance

Three useful articles:

- How to plan a modular kitchen
- Wood finishes: what to choose for everyday living
- Questions to ask before starting an interior project

This section should support search discovery and demonstrate expertise, not exist only to imitate Linoxa.

### 4.11 Final CTA

**Headline:** *Let’s make your space feel considered.*  
**Copy:** *Share your plans, preferences, and timeline. We’ll help you understand the right next step.*  
**CTA:** Book a design consultation

### 4.12 Footer

- Logo and one-sentence positioning
- Navigation
- Services
- Contact details and service area
- WhatsApp/phone/email, only after verification
- Instagram/Pinterest links, only if active
- Privacy policy and terms

---

## 5. Supporting page structure

Even though this first scope is the homepage, design the system so these pages can follow without rework:

### About
Origin, philosophy, team, craft standards, and verified credentials.

### Services
One overview page plus detail pages for the highest-value service categories.

### Projects
Filter by space type and service. Every project gets a case-study template: brief, constraints, design response, materials, execution, gallery, CTA.

### Process
A deeper version of the four-step process, including what the client supplies, what Woodex delivers, and when decisions happen.

### Contact
Short form, phone/WhatsApp, service area, preferred project type, approximate timeline, and optional budget range.

### Journal
Search-friendly homeowner advice with strong imagery and internal links to services/projects.

---

## 6. Conversion and content requirements

### Lead form fields

Keep the first interaction short:

- Name
- Phone/email
- City or project location
- Project type
- What do you need help with?
- Approximate start timeline
- Optional budget range
- Message

Provide a direct WhatsApp alternative if that is a core sales channel.

### Copy rules

- Prefer outcomes over service labels: “storage that makes mornings easier” over “wardrobe solutions.”
- Use specific evidence wherever possible.
- Never invent project numbers, years, clients, certifications, testimonials, or locations.
- Keep paragraphs under 60 words.
- Every section should answer one of: Why Woodex? What can Woodex do? What happens next?

### SEO baseline

- Title: `Woodex Interior | Thoughtful Interior Design & Custom Woodwork`
- Meta description: `Woodex Interior creates considered residential spaces through thoughtful design, custom woodwork, and precise execution. Book a consultation.`
- One H1 only on the homepage.
- Add descriptive alt text to every project image.
- Use LocalBusiness and Service structured data after business details are confirmed.
- Build project and service pages as indexable URLs, not modal-only content.

---

## 7. Interaction and responsive rules

### Motion

- Use 200–500 ms hover and state transitions.
- Use scroll reveals sparingly: opacity plus 16–24 px vertical movement.
- Respect `prefers-reduced-motion`.
- Do not hide core content behind animation.
- Avoid parallax on mobile and avoid autoplay audio.

### Responsive behavior

- Desktop: editorial two-column compositions and large image-led sections.
- Tablet: collapse to one dominant content column while retaining image/text rhythm.
- Mobile: stack sections, keep headings short, use full-width imagery, and keep CTA sticky or readily accessible.
- Minimum tap target: 44 × 44 px.
- Test at 320, 375, 768, 1024, 1280, and 1440 px widths.

### Accessibility and performance

- WCAG 2.2 AA contrast target.
- Keyboard-visible focus states.
- Semantic headings and landmarks.
- Compressed WebP/AVIF images with responsive `srcset`.
- Lazy-load below-the-fold imagery.
- Target Lighthouse: 90+ performance, accessibility, and SEO on mobile where content allows.

---

## 8. Build-ready component inventory

- `SiteHeader`
- `Button / ArrowButton`
- `HeroMedia`
- `EditorialStatement`
- `ProjectFeature`
- `ProjectCard`
- `ServiceFeature`
- `ProofPoint`
- `ProcessSteps`
- `MaterialMarquee`
- `Testimonial`
- `ArticleCard`
- `ConsultationForm`
- `Footer`

Create content as CMS data rather than hard-coding project cards, services, testimonials, and articles.

---

## 9. Delivery roadmap

### Phase 0 — Validation (1–2 days)

- Confirm exact services and service region.
- Review logo files, brand colors, and existing copy.
- Collect project list, photography, testimonials, contact channels, and legal details.
- Decide the primary conversion channel: form, phone, WhatsApp, or a combination.

### Phase 1 — Content and art direction (2–4 days)

- Approve positioning and homepage copy.
- Create a shot list for new photography.
- Select 3–5 launch projects.
- Define photo crops, material palette, and typography.

### Phase 2 — UX and visual design (3–5 days)

- Wireframe desktop and mobile homepage.
- Design hero, project, service, process, form, and footer states.
- Prototype the primary consultation flow.
- Validate with 3–5 target homeowners if possible.

### Phase 3 — Build (5–10 days)

- Implement responsive layout and CMS.
- Add optimized media, form handling, analytics, metadata, and basic schema.
- Implement motion with reduced-motion fallback.

### Phase 4 — QA and launch (2–3 days)

- Content and link audit.
- Browser/device/accessibility checks.
- Performance and form-delivery testing.
- SEO indexing, analytics events, backups, and launch checklist.

---

## 10. Acceptance criteria

The redesign is ready to launch when:

- A first-time visitor can explain what Woodex does after viewing the hero and intro.
- The primary CTA is visible above the fold and at the end of the page.
- At least three real projects are presented with useful context.
- Services, service area, phone/email/WhatsApp, and consultation process are verified.
- No placeholder or template content remains.
- The homepage works at mobile and desktop widths.
- All forms deliver successfully and show a clear confirmation state.
- Images are optimized, have alt text, and do not shift layout unexpectedly.
- The page is keyboard usable and respects reduced motion.
- Analytics tracks CTA clicks, form starts, form submissions, phone clicks, and WhatsApp clicks.

---

## 11. Open decisions before production

1. What are Woodex Interior’s exact services?
2. Which city/region does Woodex serve?
3. Is the business primarily design, manufacturing, execution, or all three?
4. What is the verified primary contact channel?
5. Which existing logo and brand assets should be retained?
6. Which 3–5 completed projects can be published?
7. Are testimonials and metrics available for use?
8. What platform will host the final site: Webflow, a custom React build, WordPress, or another CMS?

### Recommended next action

Approve the positioning and homepage section order first. Then provide the verified service list, location, contact details, logo, and new project photography so the placeholder assumptions can be replaced with final Woodex content before visual design or development begins.

---

# 12. Revised master theme — Quiet Material

The previous navy partner theme has been removed from the master visual language. The new direction is neutral, tactile, and material-led so the photography and woodwork remain the focus.

## Theme tokens

| Token | Value | Use |
|---|---|---|
| Ink | `#272622` | Primary text, navigation, footer |
| Paper | `#F3F1ED` | Main page background |
| Warm stone | `#D3CEC5` | Borders, dividers, muted surfaces |
| Clay | `#8D7C69` | Accent, labels, arrows, active states |
| Moss stone | `#777067` | CTA section and supporting surfaces |
| Charcoal | `#2D2C28` | Dark editorial sections |
| Soft white | `#F4F3EE` | Text on dark surfaces |

### Theme rules

- No dominant blue, neon, gradients, or arbitrary accent colors.
- Use color in service of material: timber, stone, plaster, linen, metal, and light.
- Use one accent color only for affordances and small labels.
- Dark sections should feel like charcoal or smoked oak, not a technology dashboard.
- Photography should carry most of the emotional color.
- Maintain a 4.5:1 minimum contrast for normal text.

---

# 13. Complete content-page master plan

## Global content model

Every page must answer three questions: **Is this for me? Can Woodex solve my problem? What should I do next?**

Every page includes:

1. A specific page title and one H1.
2. A concise proof or outcome near the top.
3. Real imagery or an intentional empty state.
4. One primary CTA and one contextual next link.
5. A related project/service link before the footer.
6. Mobile-first content order and accessible alt text.

## Page 1 — Home

**Goal:** create desire, explain the offer, and turn interest into a consultation.

Sections:

1. Animated image-led hero with one clear promise.
2. Brand point of view: why every detail has a reason.
3. Trusted craft / partner slider with verified partners only.
4. Services overview.
5. Selected projects.
6. Why Woodex: proof of craft, process, and accountability.
7. Four-step process.
8. Material/detail editorial interlude.
9. Testimonials or verified trust proof.
10. Journal previews.
11. Consultation CTA.
12. Footer.

Primary CTA: **Book a design consultation**.

## Page 2 — About Woodex

**Goal:** make the company feel human, credible, and distinct.

Sections:

1. Hero: “We make considered spaces feel personal.”
2. Founder/company story.
3. Design philosophy: proportion, material, function, longevity.
4. Craft standard: how details are checked and delivered.
5. Team or maker portraits.
6. Verified numbers, credentials, or milestones.
7. Responsible sourcing and waste approach, if substantiated.
8. Selected project link.
9. Consultation CTA.

Required content: founding story, team names, service region, real credentials, and one authentic behind-the-scenes image set.

## Page 3 — Services overview

**Goal:** help visitors identify the right entry point without overwhelming them.

Sections:

1. Hero: “One considered process. Every layer of the interior.”
2. Service selector by need: design, woodwork, kitchen, storage, execution.
3. What is included / not included.
4. Ideal client and project type for each service.
5. Process relationship: where each service begins and ends.
6. Related projects.
7. FAQ.
8. Consultation CTA.

### Service detail template

- Service hero and outcome statement
- Common client problem
- Woodex response
- Deliverables
- Materials and finish options
- Typical timeline, only if verified
- Gallery or project example
- FAQs
- Related services
- CTA

## Page 4 — Projects / portfolio

**Goal:** prove Woodex can translate a design point of view into finished spaces.

Sections:

1. Hero and short portfolio statement.
2. Filter by type: whole home, kitchen, bedroom, living, custom woodwork.
3. Editorial project grid with varied image sizes.
4. Project count or location only when verified.
5. CTA after first 3 projects and at page end.

### Case-study template

- Project name, location, type, completion year
- One-line design idea
- Brief and constraints
- Before / existing condition where available
- Layout and material response
- Custom details and joinery
- Execution notes
- Final gallery
- Client quote, only if approved
- Next project and consultation CTA

## Page 5 — Process

**Goal:** reduce fear around price, timing, decisions, and site execution.

Sections:

1. Hero: “A clear path from first idea to finished room.”
2. Step 01 — Discover: consultation, brief, site information.
3. Step 02 — Shape: concept, layout, material direction.
4. Step 03 — Detail: drawings, specifications, estimate, approvals.
5. Step 04 — Make: production, procurement, site coordination.
6. Step 05 — Live: installation, styling, handover, aftercare.
7. Client responsibilities and Woodex responsibilities.
8. Common timeline questions.
9. CTA with expected response time.

Use a sticky progress indicator on desktop and an accordion on mobile.

## Page 6 — Materials and craft

**Goal:** differentiate Woodex through tactile knowledge rather than generic luxury language.

Sections:

1. Material-led hero image.
2. Wood species and finish guide.
3. Hardware, edge, handle, and joinery detail.
4. Care and longevity guidance.
5. Responsible sourcing statement.
6. Detail gallery with captions.
7. Related service links.
8. Consultation CTA.

Do not make environmental claims without supplier documentation or a defined policy.

## Page 7 — Journal / blog index

**Goal:** support organic discovery and build trust before a consultation.

Sections:

1. Editorial blog hero.
2. Featured article.
3. Category filters: planning, materials, rooms, process, care.
4. Three-column desktop / one-column mobile article list.
5. Newsletter or consultation CTA.

Recommended launch articles:

- How to plan a kitchen that works every day
- 7 questions to ask before hiring an interior designer
- Oak, walnut, or painted cabinetry: choosing a finish
- What happens during a home interior consultation?
- How to make storage feel architectural
- A practical guide to lighting a calm living room

## Page 8 — Journal article

**Goal:** answer one real homeowner question and lead naturally to a relevant service.

Structure:

1. Category, title, reading time, date.
2. Hero image with meaningful alt text.
3. Short summary / key takeaway.
4. Article body with scannable H2s.
5. Inline project or service CTA.
6. Related articles.
7. Author or Woodex editorial note.
8. Final consultation CTA.

Add Article structured data, canonical URL, social image, and breadcrumbs.

## Page 9 — Contact / consultation

**Goal:** collect qualified project enquiries with low friction.

Sections:

1. Warm invitation and expected reply time.
2. Short consultation form.
3. Direct phone / WhatsApp / email routes.
4. What happens after submitting.
5. Service region and studio details.
6. Privacy reassurance.
7. FAQ: budget, timing, locations, and project types.

Form fields: name, email, phone, location, project type, rooms, timeline, budget range, and message. Mark budget as optional if the brand prefers a softer first contact.

## Page 10 — Thank-you state

**Goal:** reassure the visitor and create a useful next action.

- Confirm the enquiry was received.
- State realistic response time.
- Link to projects, process, and best journal articles.
- Provide urgent contact route where relevant.
- Track conversion event separately from form start.

## Page 11 — Legal and utility pages

Required before launch:

- Privacy policy
- Cookie/analytics notice if applicable
- Terms of service or project disclaimer
- 404 page with project link and consultation CTA
- Accessibility statement if required by the business context

---

# 14. Content production checklist

## Brand and business

- Final logo in SVG and light/dark variants
- Approved service list
- Service region and studio address
- Verified phone, email, WhatsApp, and social links
- Founder/team bios
- Approved brand positioning and tone

## Portfolio

- Minimum 3 complete launch projects
- 8–12 images per case study
- Project names, city, type, year, and credits
- Before/after permissions where used
- Client quote permissions

## Photography

- Wide room image, medium composition, and detail crop per space
- Consistent warm-neutral grading
- Portraits and making/process images
- Mobile-safe crops with subject away from critical edges
- Optimized WebP/AVIF exports and descriptive filenames

## Copy

- Final homepage copy
- One service detail page per priority service
- Three project case studies
- Four launch journal articles
- FAQs based on real sales questions
- Metadata, alt text, and social share descriptions

---

# 15. Scroll and slide motion specification

The motion should feel like the Linoxa reference: editorial, slow, and deliberate—not like a generic app animation.

- Hero image: 16-second subtle drift and scale; text enters once on load.
- Section reveal: opacity 0 → 1 with 32–42 px vertical travel over 700–900 ms.
- Stagger: 120 ms between sibling cards, maximum four steps.
- Project images: 1.04 scale on hover, 500–800 ms easing.
- Partner cards: hover/focus crossfade to matching copy; automatic rotation every 4.5 seconds.
- Process: each row reveals as it enters the viewport.
- Blog cards: image crop settles first, title follows by 120 ms.
- CTA: no aggressive bouncing or endless looping.
- Reduced motion: remove transforms, autoplay, and automatic partner rotation.

---

# 16. Live-site audit status

**Audited URL:** `https://preview-chat-74595c3e-4304-43cb-a6d0-32e201e7a418.space-z.ai/`

**Audit result:** The URL currently exposes only a Z.ai logo to the content audit tool. No Woodex navigation, homepage content, service pages, project gallery, blog content, contact details, metadata, or conversion form could be verified from the public response.

### Immediate technical checks

1. Confirm the preview deployment points to the Woodex build, not an empty shell or default Z.ai route.
2. Verify the domain serves the correct HTML title and description.
3. Check that the root route, page assets, and JavaScript load without console errors.
4. Confirm external images have local fallbacks or optimized production assets.
5. Test contact form delivery, phone links, WhatsApp links, and analytics events.
6. Verify mobile navigation and reduced-motion behavior.
7. Replace all fictional names, locations, partner labels, articles, and email addresses before public launch.

### Current local build audit

The working homepage now includes the redesigned neutral theme, animated hero, partner slide section, scroll reveals, services, projects, process, journal, contact CTA, and footer. The local build is served by the active Woodex Interior preview. The next production gate is replacing placeholder content with verified Woodex business and project data.

---

# 17. Next-step execution plan

### Next 1 — Content validation

Provide the exact services, city/region, contact details, approved logo, real projects, and testimonials.

### Next 2 — Production content

Replace working assumptions with approved copy, project data, partner information, and photography.

### Next 3 — Page build

Create About, Services, Service Detail, Projects, Case Study, Process, Journal, Article, Contact, Thank You, and Legal templates from the content model above.

### Next 4 — QA and go-live

Run responsive, accessibility, performance, SEO, form, analytics, and cross-browser checks. Then point the live domain at the verified Woodex deployment.

---

# 18. Reference refinement plan — Cool Modern Linoxa Direction

Based on the supplied reference screenshots, the next iteration should move away from warm interior-editorial styling and toward a cool, architectural, monochrome system.

## Typography

- Use one modern grotesk/sans-serif family across the entire site.
- Hero headline: light-to-regular weight, very large, tight tracking, two-line composition.
- Navigation and labels: compact medium weight with generous horizontal spacing.
- No serif display font, no italic headline treatment, and no decorative script.
- Use the oversized wordmark treatment at the bottom of the hero: `INTERIORS`, `CRAFT`, or `SPACES`.

## Theme

- Base: charcoal / graphite / cool gray / white.
- Accent: restrained steel gray only.
- Remove oak, clay, beige, moss, and warm brown accents from the master theme.
- Use image temperature and shadow for atmosphere rather than brand color.

## Motion

- Hero: image scale drift, opacity reveal, text rise, vertical grid-line reveal, oversized wordmark slide-up.
- Scroll: sections reveal from below with staggered children.
- Services: horizontal slide/active-card treatment.
- Portfolio: image crop shift and card title reveal.
- Partner/craft section: slide detail panel with hover/focus and timed rotation.
- Respect reduced-motion preferences by disabling transforms and autoplay.

---

# 19. Section refinement — Services and footer

## Services section

Use the supplied `What we do / Made to fit your life` pattern as the section anchor. The section now follows this order:

1. Small uppercase label.
2. Large two-line sans-serif heading.
3. Supporting statement.
4. Large image-led service showcase.
5. Image caption and service number.
6. Short outcome-led copy and CTA.
7. Four service cards below as the complete service index.

The showcase image uses a slow scale-on-scroll/hover treatment with a dark image wash so copy remains legible. The image must be replaced with approved Woodex project photography before launch.

## Footer

Keep the footer quiet and architectural:

- A cool-gray consultation CTA above the footer.
- Dark graphite footer surface.
- Four-column desktop layout: brand, explore, services, contact.
- Thin divider before legal/copyright row.
- No decorative warm colors or crowded social icon rows.
- On mobile, stack brand first, then navigation columns, then contact.

---

# 20. Final theme constraint — four colors only

The visual system is now restricted to four colors:

1. **Black** `#111111` — primary backgrounds, headings, footer.
2. **White** `#FFFFFF` — primary surfaces and text on black.
3. **Gray** `#888888` — muted copy, labels, CTA section, and restrained accents.
4. **Light gray** `#E6E6E6` — page surface, borders, and soft alternate section.

No beige, brown, blue, green, clay, oak, navy, or additional accent colors should be introduced. Photography may retain natural color only when approved; otherwise use grayscale treatment for the hero and supporting imagery.

The contact CTA has been reduced from a large open section to a compact consultation band so the footer arrives sooner and the page maintains the reference site's tighter rhythm.

---

# 21. Hero refinement from latest reference

The hero now follows the supplied Linoxa composition:

- Small label: **Life enhanced**
- Large two-line statement: **Design that enhances human experience**
- Compact white pill CTA with circular arrow
- Supporting paragraph positioned beside the CTA on desktop
- Oversized bottom wordmark: **CREATE**
- Dark image treatment with vertical grid lines
- Cool monochrome color treatment
- Slow image drift, text rise, and wordmark slide-up

The copy is adapted for Woodex Interior while keeping the visual rhythm of the reference.

---

# 22. Navigation, services mega-menu, and hero slider

## Navigation

The primary navigation now includes a Services mega-menu with these groups:

- Interior Design: Commercial Interior, Residential Interior, Office & Corporate, Retail & Shop, Brand Shop & Outlet
- Fit-Out: Office Fit-Out, Commercial Fit-Out, Residential Fit-Out
- Hospitality: Restaurant Interior, Cafe Interior
- Specialist: Custom Furniture & Joinery, Interior Renovation, Turnkey Interiors
- Studio: 3D Studio, Office Furniture

The menu ends with the promise: **Send us your floor plan. Get a budget range in 48 hours.** This timing must be verified before public launch.

## Hero slider

The hero now rotates through three compositions using the same full-color architectural image and matched spacing:

1. Life enhanced — Design that enhances human experience
2. Design · build · deliver — See your space finished first
3. No surprises on handover day — Approve it in 3D. Get exactly that.

Each slide uses a fade/vertical slide transition and rotates every 6.5 seconds. The animation must pause or become static for reduced-motion users.

---

# 23. Hero spacing correction and debug audit

The hero layout now follows the reference proportions more closely:

- Two-line headline moved upward into the upper-left content zone.
- Headline size reduced to a modern reference-scale display size.
- Supporting paragraph remains aligned to the CTA row on desktop.
- Oversized bottom wordmark is pushed below the fold edge so it is intentionally cropped, not floating in the middle of the hero.
- Extra metadata and scroll text remain removed.
- Mobile layout falls back to a stacked flow so no text overlaps.

Debug checks completed:

- JavaScript syntax check passed.
- Preview server restarted on port 4173.
- Three hero slide structures remain present and use the same spacing system.

---

# 24. Core six services section

The former partner grid is now a service-led interactive section. It presents six core Woodex offers:

1. Interior Design
2. Commercial Interior
3. Residential Interior
4. Fit-Out
5. Hospitality Spaces
6. Joinery & Furniture

Each card has a matching detail panel, hover/focus state, and timed slide rotation. This keeps the reference interaction pattern while making the content directly useful for Woodex prospects.

---

# 25. Footer redesign and contact-section removal

The standalone `Start a conversation` section has been removed to reduce page length and match the reference's more compact ending.

The footer now carries the conversion moment:

- About Woodex Interior intro
- Large “Thoughtful spaces. Lasting detail.” statement
- Pill-shaped “Get in touch” CTA
- Brand statement and navigation columns
- Services links
- Email and social contact
- Minimal legal row

The footer is anchored with `id="contact"` so existing navigation and CTA links continue to work without a separate contact section.

---

# 26. Internal page rollout plan

`index.html` remains the master homepage. All supporting pages should reuse the same Woodex header, four-color theme, typography, CTA language, and footer structure.

## Page map

- `about.html` — studio story, design principles, team, craft standards
- `services.html` — six core services and service detail entry points
- `process.html` — discovery, design, detail, build, handover
- `journal.html` — editorial index and guidance content
- `contact.html` — consultation form and direct contact routes
- `portfolio-three.html` — portfolio index and project discovery

## Linking rules

- Logo always returns to `index.html`.
- Main navigation links to About, Services, Portfolio, Journal, and Contact.
- Every content page includes a next-step CTA and related-page links.
- Footer repeats the main navigation and contact route.
- Project and service cards link to the relevant page or case study.
- No dead-end page should exist without a link back to the homepage or portfolio.
