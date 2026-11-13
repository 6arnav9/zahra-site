---
target: contact page
total_score: 31
p0_count: 0
p1_count: 1
timestamp: 2026-11-13T15-07-35Z
slug: app-contact-page-tsx
---
#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Submitting state and confirmation screen work well; lacks inline green validity ticks on fields |
| 2 | Match System / Real World | 4/4 | Plain, simple, natural terminology ("Hire Workers", "Partner Agency", "General Inquiry") |
| 3 | User Control and Freedom | 3/4 | Tab switching preserves common inputs; form reset works; lacks one-click clear button |
| 4 | Consistency and Standards | 4/4 | Cohesive brand tokens, input states, and spacing following DESIGN.md |
| 5 | Error Prevention | 3/4 | Required tags and submit validation; lacks browser autoComplete tags and live format validation |
| 6 | Recognition Rather Than Recall | 4/4 | Visual icon tabs, explicit labels, volume chip selections prevent recall burden |
| 7 | Flexibility and Efficiency | 2/4 | No browser autoComplete attributes (name, email, tel), no phone/email quick copy on office cards |
| 8 | Aesthetic and Minimalist Design | 3/4 | Clean, dark, uncluttered; lacks architectural prestige imagery ("Industrial Luxury" north star) |
| 9 | Error Recovery | 3/4 | Inline field-level error messages with alert icons; form data is preserved |
| 10 | Help and Documentation | 2/4 | No contextual microcopy on urgent mobilization SLA or direct hotline on the form fold |
| **Total** | | **31/40** | **Good (Solid foundation, address weak areas)** |

#### Anti-Patterns Verdict

**Start here.** Does this look AI-generated?

**LLM assessment**: No. The contact page does not exhibit common AI slop tells. It avoids side-stripe borders, gradient text, glassmorphism containers, nested cards, and decorative numbered kickers (01/02/03). The copy is grounded, plain, and direct rather than overwrought corporate marketing speak.

**Deterministic scan**: Ran `detect.mjs --json app/contact app/components/pages/contact`. 0 findings across all contact files. Clean baseline.

**Visual overlays**: Skipped (browser automation tool unavailable in this environment; fallback signal: local static code review and automated detection).

#### Overall Impression
The contact page is clean, fast, and remarkably focused. By eliminating extraneous hero blocks and FAQ widgets, the interface gets straight to the point: allowing enterprise clients, recruitment agencies, and general visitors to reach Al Zahra HR. However, in stripping away excess, the page feels slightly spartan compared to the "Industrial Luxury" and "The Global Embassy" brand identity described in PRODUCT.md. A few targeted enhancements—such as browser autofill support, subtle trust reassurance for enterprise clients, and quick copy actions—will elevate it to world-class quality.

#### What's Working
1. **Multi-Audience Architecture**: Switching between "Hire Workers", "Partner Agency", and "General Inquiry" dynamically displays only the relevant inputs without clearing shared fields (Name, Email, Phone).
2. **Simple, Transparent Copywriting**: Plain English with zero recruitment jargon. Labels and placeholders are immediately understandable to multinational partners across the UAE, India, and Nepal.
3. **Responsive Dark-Mode Map**: Clear Google Maps embed paired with tabbed office selection (Dubai HQ, Mumbai & Delhi, Kathmandu), one-click address copying, and instant directions.

#### Priority Issues

- **[P1] Form Efficiency & Mobile Autofill Deficit**:
  - **Why it matters**: Inputs lack standard `autoComplete` attributes (`autoComplete="name"`, `autoComplete="email"`, `autoComplete="tel"`). On mobile, users must manually type every field without browser autofill assistance, increasing friction and form abandonment.
  - **Fix**: Add appropriate `autoComplete` attributes and `inputMode` (`email`, `tel`) across all input fields.
  - **Suggested command**: `$impeccable polish contact page`

- **[P2] Missing Immediate Trust & Reassurance for Enterprise Inquiries**:
  - **Why it matters**: Enterprise decision-makers procuring 200+ workers seek immediate assurance regarding confidentiality, SLA response time, and licensing before submitting manpower requirements.
  - **Fix**: Add an understated reassurance line or direct VIP mobilization hotline ("Need immediate deployment? Call Dubai HQ directly at +971 55 999 6543") near the submit button.
  - **Suggested command**: `$impeccable clarify contact page`

- **[P2] Brand Atmosphere ("Industrial Luxury" Alignment)**:
  - **Why it matters**: PRODUCT.md specifies "Industrial Luxury: Represent the blue-collar workforce through a high-end lens... Generous whitespace and authoritative scale." The page currently consists of uniform dark boxes without architectural grounding or visual depth.
  - **Fix**: Introduce subtle architectural ambient lighting, gold accent cues, or delicate background grid geometry from DESIGN.md.
  - **Suggested command**: `$impeccable bolder contact page`

- **[P3] Office Card Contact Micro-Actions**:
  - **Why it matters**: While the address has a dedicated "Copy Address" button with live feedback, phone numbers and emails rely solely on `tel:` and `mailto:` links, forcing desktop users to manually select and copy text.
  - **Fix**: Add quick-copy or copy-to-clipboard micro-interactions for phone and email details.
  - **Suggested command**: `$impeccable polish contact page`

#### Persona Red Flags

- **Tariq (Enterprise Decision Maker / VP of Operations in UAE)**:
  - *Walkthrough*: Visits `/contact` to request 250 MEP technicians for an urgent infrastructure project.
  - *Red Flags*: Enters the form with no immediate visibility of corporate confidentiality guarantees or dispatch response times prior to hitting submit; cannot see an immediate escalation phone number on the form fold itself.

- **Rajesh (International Recruitment Partner Director in Mumbai)**:
  - *Walkthrough*: Visits `/contact` to register an agency partnership.
  - *Red Flags*: Fills out agency details and license number, but finds no way to attach an agency profile deck or license certificate PDF, leaving uncertainty about how formal the partnership submission is.

- **Casey (Distracted Mobile User)**:
  - *Walkthrough*: Navigates to `/contact` on a mobile device while on site.
  - *Red Flags*: Browser does not suggest saved contact details because inputs lack `autoComplete` attributes; swiping across the map container on a small screen risks getting trapped in map pan gestures.

#### Minor Observations
- The submission confirmation screen displays a clean Reference ID (`AZ-xxxxxx`), but would benefit from a quick "Copy Reference ID" button.
- In `ContactOffices.tsx`, tab buttons use `role="tab"` and `role="tablist"` but could include `aria-controls` pointing to the panel container for stricter WCAG compliance.
- "Other Country" and "Other" select options do not reveal a text input for specifying custom values.

#### Questions to Consider
- "Should we add a direct enterprise mobilization hotline badge near the submit action for urgent inquiries?"
- "Would international agency partners benefit from a document/profile attachment capability?"
- "Should we introduce a subtle architectural texture or ambient glow to ground the page in Dubai's skyline?"
