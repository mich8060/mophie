## 🧱 Page Purpose

This page communicates:
- Project timeline
- Roles and responsibilities
- Phase-by-phase execution
- Key risks and control points

It should feel:
- Structured
- Scannable
- Intentional

---

## 🧭 Page Layout (React Implementation Guide)

### Layout Structure

<Page> <SidebarNav /> <MainContent> <Hero /> <Overview /> <Team /> <Principles /> <Timeline /> <ControlPoints /> <Tracking /> <SuccessCriteria /> </MainContent> </Page> ```
🧩 Components to Build
1. <SidebarNav />
Sticky left navigation
Anchor links to sections
Highlights active section on scroll

Sections:

Overview
Team
Principles
Timeline
Control Points
Weekly Tracking
Success Criteria
2. <Hero />
Title
Short description
Target launch date
3. <Section />

Reusable wrapper component

Props:

title
id
children
4. <PhaseCard />

Used inside Timeline

Props:

title
dateRange
focus
outputs
responsibilities
dependencies
risks
5. <List />

Simple styled list for consistency

📄 Content
🚀 Overview

Goal
Deliver a new website experience that defines Mophie’s brand and establishes a scalable system.

Approach
Website-first. The website defines the brand.
Brand guidelines are extracted from the final system.

Target Launch
June 1

👥 Team
Lead: Experience, UI, Art Direction, Brand Extraction
Videographer (1): Motion and interaction content
Product Photographers (2): Product imagery
Product Marketers (2): Messaging and positioning
Graphic Designers (2): Assets and layout support
E-Commerce Manager (Starts April 23): Conversion and platform constraints
🧭 Principles
Product is always the hero
Minimal environments
Content supports the product
Interaction adds clarity
Decisions are validated through execution
📅 Timeline

Use <PhaseCard /> for each phase

Phase 1 — Experience Definition

Week 1–2

Focus
Define how the product lives on the site

Key Outputs

Homepage concept
Product page blueprint
Initial UI direction

Responsibilities

Lead: Structure and principles
Product Marketing: Messaging
Designers: Layout support

Dependencies

Product positioning alignment

Risks

Premature brand decisions
Phase 2 — Layout + Interaction System

Week 3

Focus
Lock structural decisions

Key Outputs

Wireframes
Layout system
Interaction direction

Responsibilities

Lead: System definition

Dependencies

Phase 1 alignment

Risks

Late layout changes
Phase 3 — Content Direction

Week 3–4

Focus
Define content based on design

Key Outputs

Shot list
Photography rules
Video concepts

Responsibilities

Lead: Art direction
Photo/Video: Feasibility
Marketing: Messaging alignment

Dependencies

Approved layouts

Risks

Generic content
Phase 4 — Design + Production

Week 4–6

Focus
Design and content in parallel

Key Outputs

Homepage design
Product pages
UI system

Responsibilities

Lead: Design
Content team: Production
E-Com: Validation

Dependencies

Content readiness
Platform constraints

Risks

Designing around weak assets
Phase 5 — System Expansion

Week 6–7

Focus
Extend design system

Key Outputs

Category pages
Landing pages
Components

Responsibilities

Lead: Expansion
E-Com: Conversion
Marketing: Messaging

Dependencies

Stable system

Risks

Inconsistency
Phase 6 — Brand Extraction

Week 7–8

Focus
Document brand from execution

Key Outputs

Typography system
Color system
Photography rules
Voice patterns

Responsibilities

Lead: Documentation

Dependencies

Final designs

Risks

Reinventing instead of extracting
Phase 7 — Finalization

Final Week

Focus
Prepare for handoff

Key Outputs

Final files
Dev specs

Responsibilities

Lead: Final polish

Dependencies

Completed phases

Risks

Late-stage changes
⚠️ Control Points
Product Page First

Everything should reinforce product clarity.

Content Before Production

No assets created without direction.

Consistency Over Variety

System > exploration.

📊 Weekly Tracking

This can be rendered as a card or table

Week Template

Focus
Primary goal

Key Outputs

Output
Output

Dependencies

Dependency

Risks

Risk
✅ Success Criteria
Product is clearly the focal point
Visual system is consistent
Content is intentional
Experience feels premium
Brand system is extractable
🎨 Styling Suggestions (Optional)
Use a 12-column grid
Max width: 1200–1400px
Section spacing: 80–120px
Typography:
Headings: bold, large scale
Body: minimal, readable
Cards:
Soft shadows or subtle borders
Timeline:
Vertical flow or stacked cards
⚙️ Suggested Tech
Vite + React
Tailwind or CSS Modules
react-scroll or IntersectionObserver for nav highlighting
🧠 Implementation Notes
Build components first, then map content
Keep sections modular
Avoid hardcoding layout inside content
Prioritize readability over decoration