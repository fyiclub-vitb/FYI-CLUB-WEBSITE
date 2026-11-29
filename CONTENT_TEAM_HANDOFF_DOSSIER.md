# FYI Club Website — Complete Content Team Handoff Dossier
**For:** FYI Club Content & Copywriting Team  
**Scope:** Every single page, section, UI element, ticker tape, and copy line across the entire website with exact file paths, current text, and replacement instructions.

---

## Table of Contents
1. [Global Elements & Never-Ending Lines (Marquees & Tickers)](#1-global-elements--never-ending-lines-marquees--tickers)
2. [Global Navigation Bar (Header)](#2-global-navigation-bar-header)
3. [Global Footer](#3-global-footer)
4. [Homepage (`/`) — Section by Section](#4-homepage---section-by-section)
   - 4.1 Hero Section & Live Telemetry
   - 4.2 Kinetic Marquee Ribbon 1
   - 4.3 Dual-Track Marquee Ticker
   - 4.4 Brand Poster Section
   - 4.5 Manifesto Section
   - 4.6 Kinetic Marquee Ribbon 2
   - 4.7 Snaking Bulb Wire Roadmap & Interactive Tool Cards
   - 4.8 Featured Builds Section
   - 4.9 Activities / Sprints Section
   - 4.10 Upcoming Events Section
   - 4.11 Core Builders Section
   - 4.12 FAQs Section
   - 4.13 Join CTA Section
5. [About Page (`/about`)](#5-about-page-about)
6. [Projects Page (`/projects`)](#6-projects-page-projects)
7. [Events Page (`/events`)](#7-events-page-events)
8. [Team Page (`/team`)](#8-team-page-team)
9. [Gallery Page (`/gallery`)](#9-gallery-page-gallery)
10. [Join Page (`/join`) & Application Modal](#10-join-page-join--application-modal)
11. [Central Data Files Guide for Developers](#11-central-data-files-guide-for-developers)

---

## 1. Global Elements & Never-Ending Lines (Marquees & Tickers)

These are the infinite looping text ribbons that run across the website:

### 1.1 Top Live Status Capsule (Navbar)
* **File:** [`src/data/clubMeta.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/clubMeta.ts) (Variable: `CLUB_META.status`)
* **What it is:** Glowing animated status pill in the top-right header.
* **Current Line:** `STATUS: BUILDING WEIRD & USEFUL THINGS ⚡`
* **What Content Team should provide:** 1 short punchy status line (under 6 words) indicating current club pulse or admissions status.

---

### 1.2 Homepage Ribbon #1 (Post-Hero Marquee)
* **File:** [`src/pages/home/HomePage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/HomePage.tsx) (Line 27)
* **What it is:** High-speed, brutalist continuous ribbon below the hero section.
* **Current Items in the Loop:**
  1. `BUILT FOR DEPLOYMENTS`
  2. `WHILE CAMPUS SLEEPS WE COMPILE`
  3. `NO SLIDE DECKS ALLOWED`
  4. `100% STUDENT DRIVEN`
  5. `SOLDER SMOKE & BARE-METAL CODE`
  6. `ROGUE INNOVATION GUILD`
* **What Content Team should provide:** 4–6 short, aggressive, builder-culture slogans in all-caps.

---

### 1.3 Dual-Track Marquee Ticker (Between Hero & Brand Poster)
* **File:** [`src/pages/home/sections/MarqueeTicker.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/MarqueeTicker.tsx)
* **What it is:** A dark industrial double-track marquee.
* **Top Track (Bold Leftbound Slogans):**
  * `• CODE THAT RUNS`
  * `• HARDWARE THAT MOVES`
  * `• TESTED ON CAMPUS WI-FI`
  * `• ZERO CORPORATE FLUFF`
  * `• SHIP OR DIE`
  * `• 100% STUDENT PRODUCED`
* **Bottom Track (Rightbound Monospace Tech Keywords):**
  * `RUST CRATES`
  * `WASM MESH`
  * `GLSL SHADERS`
  * `STM32 BARE METAL`
  * `ROS 2 AUTONOMY`
  * `ONNX EDGE AI`
  * `VIT BHOPAL`
  * `LAB 02`
  * `SEHORE TESTBED`
  * `60 FPS WEBGL`
* **What Content Team should provide:**
  - 6 bold philosophy phrases for the top track.
  - 8–10 real tech stacks, protocols, microcontrollers, and campus locations for the bottom track.

---

### 1.4 Homepage Ribbon #2 (Post-Manifesto Marquee)
* **File:** [`src/pages/home/HomePage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/HomePage.tsx) (Line 33)
* **What it is:** Slanted black marquee dividing the manifesto and the bulb wire roadmap.
* **Current Items in the Loop:**
  1. `OPEN SOURCE BY DEFAULT`
  2. `ZERO CORPORATE CRAP`
  3. `ACTUAL CODE > PITCH DECKS`
  4. `VIT BHOPAL CHAPTER`
  5. `TESTED ON VOLATILE HOSTEL WI-FI`
  6. `FYI GUILD`
* **What Content Team should provide:** 5–6 bold statements about club ethos and open-source mindset.

---

### 1.5 Bulb Wire Roadmap High-Voltage Ticker Tape
* **File:** [`src/pages/home/sections/BulbWireRoadmap.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/BulbWireRoadmap.tsx) (Line 65)
* **What it is:** Bright yellow warning ticker tape that heads the animated interactive roadmap.
* **Current Items in the Loop:**
  1. `⚡ LIVE HIGH-VOLTAGE CONDUIT`
  2. `IDEAS DON'T SLEEP IN DRAFT`
  3. `SOLDER SMOKE > PITCH DECKS`
  4. `TESTED ON VOLATILE HOSTEL WI-FI`
  5. `100% STUDENT PRODUCED`
  6. `FROM 2 AM CHAI TO PRODUCTION DEPLOYS`
* **What Content Team should provide:** 5–6 industrial/electrical metaphor phrases or keep current verified lines.

---

### 1.6 Projects Page Marquee Ribbon
* **File:** [`src/pages/projects/ProjectsPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/projects/ProjectsPage.tsx) (Line 31)
* **What it is:** Orange ribbon spanning the top of the Projects directory.
* **Current Items in the Loop:**
  1. `OPEN SOURCE`
  2. `MULTIPLAYER GAMES`
  3. `COLLABORATIVE WORKSPACES`
  4. `EVENT SCHEDULING`
  5. `CAMPUS AUTOMATION`
  6. `LIVE DEPLOYMENTS`
* **What Content Team should provide:** 5–7 project domains or categories built by your members.

---

### 1.7 Team Page Marquee Ribbon
* **File:** [`src/pages/team/TeamPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/team/TeamPage.tsx) (Line 69)
* **What it is:** Cyan ribbon spanning the top of the Team roster.
* **Current Items in the Loop:**
  1. `TECHNICAL TEAM`
  2. `DESIGN & CONTENT`
  3. `EVENT MANAGEMENT`
  4. `PHOTOGRAPHY`
  5. `PR & OUTREACH`
  6. `SOCIAL MEDIA`
  7. `100% STUDENT DRIVEN`
* **What Content Team should provide:** The official list of your club's 6 functional teams.

---

## 2. Global Navigation Bar (Header)
* **File:** [`src/components/layout/Navbar.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/layout/Navbar.tsx)

| Element Name | Where It Is | Current Content | Content Team Action / Required Data |
| :--- | :--- | :--- | :--- |
| **Brand Logo Alt Text** | Inside navbar logo | `FYI Club VIT Bhopal Logo - Fraternity of Young Innovators` | Standardized (Keep as is) |
| **Brand Text Lockup** | Left of Navbar | `fyi.vitbhopal CHAPTER` | Keep as is |
| **Sub-brand Label** | Under logo text | `Fraternity of Young Innovators · VIT Bhopal` | Keep as is |
| **Nav Links** | Center of Navbar | `Home`, `About`, `Projects`, `Events`, `Team`, `Gallery` | Confirm 6 navigation routes |
| **Status Capsule** | Right of Navbar | `STATUS: BUILDING WEIRD & USEFUL THINGS ⚡` | Short status update (from `clubMeta.ts`) |
| **CTA Button** | Far right | `JOIN FYI ↗` | Action text to apply |

---

## 3. Global Footer
* **File:** [`src/components/layout/Footer.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/layout/Footer.tsx)

| Element Name | Where It Is | Current Content | Content Team Action / Required Data |
| :--- | :--- | :--- | :--- |
| **Pre-headline Badge** | Top left of footer | `• TRANSMISSION COMPLETE` | Keep or provide sign-off line |
| **Monumental Headline** | Main footer heading | `OKAY, THAT'S ENOUGH WEBSITE.` | Humorous builder sign-off |
| **Official Channels Label** | Top right of footer | `OFFICIAL CHANNELS` | Section title |
| **Featured Social Link** | Top right under label | `Instagram @fyivitbhopal` | Confirm active Instagram handle |
| **Directory Navigation** | Grid of 6 links | `Home`, `About`, `Projects`, `Events`, `Team`, `Gallery` | Confirm all page links |
| **Brand Caption** | Beside footer logo | `Fraternity of Young Innovators · VIT Bhopal University` | Confirm university chapter name |
| **Social Media Buttons** | Center bottom row | `INSTAGRAM ↗`, `LINKEDIN ↗`, `GITHUB ↗`, `DISCORD ↗` | Verify the 4 exact URLs in `clubMeta.ts` |
| **Copyright Notice** | Bottom right | `© [CURRENT_YEAR] FYI.VITBHOPAL.` | Automatically updates year |

---

## 4. Homepage (`/`) — Section by Section

### 4.1 Hero Section & Live Telemetry
* **File:** [`src/pages/home/sections/HeroSection.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/HeroSection.tsx)

| Element Name | Current Line / Text | Content Team Action / Instructions |
| :--- | :--- | :--- |
| **Rotating Stamp Seal** | `• FYI CLUB • VIT BHOPAL • 100% STUDENT RUN •` + badge `RAW` | Rotating SVG stamp in top right. Confirm text. |
| **Telemetry Pill Bar** | `VIT BHOPAL [IST] — {bhopalTime} • STATUS: LIVE IN PRODUCTION` | Live campus clock + operational status. |
| **Sticker Pill 01** | `ROGUE INNOVATION GUILD` | Short sticker text |
| **Sticker Pill 02** | `TESTED ON VOLATILE HOSTEL WI-FI` | Humorous campus reality line |
| **Sticker Pill 03** | `ACTUAL CODE > PITCH DECKS` | Builder motto |
| **Sticker Pill 04** | `ZERO CORPORATE CRAP` | Anti-corporate badge |
| **H1 Overline** | `FYI CLUB · VIT BHOPAL \| FRATERNITY OF YOUNG INNOVATORS` | Exact-match SEO keyword line |
| **H1 Monumental Title** | `IDEAS DON'T SLEEP IN DRAFT.` | Main home punchline |
| **Marker Subtitle** | `WE BUILD WHAT ACTUALLY SHIPS.` | Subtitle |
| **Handwritten Quote** | `~ While campus sleeps, we compile.` | Hand-drawn script quote (from `clubMeta.ts: heroSubtitle`) |
| **Narrative Paragraph** | *"FYI Club (Fraternity of Young Innovators) is the official student-run technology and innovation club at VIT Bhopal University, under the Dean of Student Welfare (DSW). We bring students together to build software, solder hardware, and ship working prototypes."* | 2–3 sentence official club mission and summary. |
| **Primary Action Button** | `EXPLORE OUR BUILDS ↗` | Links to `#selected-works` |
| **Secondary Button** | `THE MANIFESTO ↓` | Links to `#manifesto` |
| **Hand-drawn Doodle Note** | `[yes, we actually soldered this]` | Playful note with curved arrow |
| **Telemetry Metric Card 1** | Stamp: `CAMPUS` \| Value: `VIT` \| Label: `Bhopal Chapter` | Key metric |
| **Telemetry Metric Card 2** | Stamp: `ESTABLISHED` \| Value: `2024` \| Label: `Student Innovation Guild` | Founding year |
| **Telemetry Metric Card 3** | Stamp: `COHORT 2026` \| Value: `OPEN` \| Label: `Rolling Admissions` | Current admission status |
| **Telemetry Metric Card 4** | Stamp: `GOAL` \| Value: `100%` \| Label: `Hands-on Code & Hardware` | Club priority target |

---

### 4.2 Brand Poster Section
* **File:** [`src/pages/home/sections/BrandPoster.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/BrandPoster.tsx)

| Element Name | Current Line / Text | Content Team Action |
| :--- | :--- | :--- |
| **Overline Badge** | `FYI INNOVATION METHOD • VIT BHOPAL` | Section tag |
| **Word 1** | `CREATE.` | 1-word pillar |
| **Overlapping Sticker 1** | `NOT ANOTHER FIGMA DEMO` | Playful callout sticker |
| **Word 2** | `COLLABORATE.` | 1-word pillar |
| **Overlapping Sticker 2** | `OPEN SOURCE BY DEFAULT` | Playful callout sticker |
| **Word 3** | `INVENT.` | 1-word pillar |
| **Bottom 3 Tech Tags** | `SYSTEMS CRAFT • HARDWARE MASTERY • RADICAL EDITORIAL TASTE` | 3 discipline badges |

---

### 4.3 Manifesto Section
* **File:** [`src/pages/home/sections/ManifestoSection.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/ManifestoSection.tsx)

| Element Name | Current Line / Text | Content Team Action |
| :--- | :--- | :--- |
| **Section Tag** | `HOW WE STARTED • 01` | Numbered section stamp |
| **Section Title** | `ABOUT FYI CLUB · VIT BHOPAL` | H2 section heading |
| **Yellow Highlight Box** | *"Four tired students, a box of STM32 chips, and one shared itch to make real things at VIT Bhopal University."* | 1 punchy origin sentence |
| **Story Lead Paragraph** | *"We got sick of teams winning campus hackathons with sterile slide decks and zero working repositories."* | Opening grievance |
| **Story Body Paragraph** | *"University curricula test short-term memorization; the real world demands architects who can stay calm while a production build throws obscure compiler errors at 3:45 AM. FYI exists because we refused to sit around waiting for permission to build ambitious things."* | Complete origin philosophy |
| **Club Rule 01** | `RULE 01: The Syllabus is Not a Ceiling` — *"If classroom theory stops at basics, we explore kernel concepts, custom network protocols, and real embedded microcontrollers."* | Confirm or rewrite Rule 01 |
| **Club Rule 02** | `RULE 02: Good Code Needs Solder Smoke` — *"Software gets exciting when connected to the physical world. We bridge web interfaces with microcontrollers, sensors, and robotics."* | Confirm or rewrite Rule 02 |
| **Club Rule 03** | `RULE 03: Aesthetics Are Not Optional` — *"High-speed systems without aesthetic taste are incomplete. We reject generic Bootstrap templates and sterile enterprise dashboards."* | Confirm or rewrite Rule 03 |
| **Club Rule 04** | `RULE 04: If It Runs, Deploy It` — *"No code trapped on localhost forever. Ship the public URL, release the repo, publish the hardware schematic."* | Confirm or rewrite Rule 04 |
| **Base of Operations Bar** | `BASE OF OPERATIONS: LAB 02 & CENTRAL INNOVATION BLOCK • VIT BHOPAL` | Actual campus room / lab location |
| **Polaroid Stamp & EXIF** | `EXIF: 02:48 AM • SHOT ON PIXEL` \| `Midnight Deployment Energy • Block 02 Lab` \| `OCT 2024` | Lab photo metadata |
| **Polaroid Caption Quote**| `"We fixed the packet drops with two capacitors and pure willpower."` | Authentic quote from club members |

---

### 4.4 Snaking Bulb Wire Roadmap & Interactive Tool Cards
* **Files:** [`src/pages/home/sections/BulbWireRoadmap.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/BulbWireRoadmap.tsx) & [`src/data/roadmap.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/roadmap.ts)

| Step / Node | Tag & Date | Title & Subtitle | Narrative Description | Interactive Tool Box (What's in it) |
| :--- | :--- | :--- | :--- | :--- |
| **Step 01** | `GUILD INCEPTION` \| `JAN 2024` | Title: **Founding the Fraternity of Young Innovators**<br>Subtitle: *Official VIT Bhopal Chapter* | *"Established as an official technical and student-led innovation guild under the Dean of Student Welfare (DSW) at VIT Bhopal University to cultivate a hands-on builder culture."* | **Tool #01: Electric Filament Bulb**<br>Status: `BLUE & ORANGE GLOW`<br>Tags: `["Innovation Chapter", "VIT Bhopal DSW", "Student Driven"]` |
| **Step 02** | `CAMPUS ALLOCATION` \| `FALL 2024` | Title: **Securing the Prototyping Workbench**<br>Subtitle: *Central Innovation Space* | *"Setting up designated assembly stations, solder equipment, microcontrollers, and collaborative workspace for hardware and software experimentation."* | **Tool #04: Lab 02 Workbench**<br>Status: `GPIO READY`<br>Hardware: `FYI-S3 Dual-In-Line IC Chip`<br>Tags: `["Microcontrollers", "Soldering Tools", "Collaborative Space"]` |
| **Step 03** | `COHORT ADMISSIONS` \| `SPRING 2026` | Title: **Cohort 2026 Open Admissions**<br>Subtitle: *Freshmen & Sophomores Welcome* | *"Opening admissions for students across Software, Robotics, WebGL, AI, and Product Design. Applications are reviewed on genuine curiosity, not resume fluff."* | **Tool #02: P2P Mesh Console Terminal**<br>Lines:<br>`> aether-mesh --discover-blocks`<br>`> [OK] Block 04 <-> Block 07 PEERED`<br>`> 140,291 packets routed over Wi-Fi shadow`<br>`> Central server dependencies: 0_`<br>Tags: `["Open to All Branches", "No Resume Required", "Rolling Review"]` |
| **Step 04** | `INAUGURAL SHIPATHON` \| `SUMMER 2026` | Title: **First 36-Hour Hardware & Software Sprint**<br>Subtitle: *Campus Hackathon & Showcase* | *"An intensive sprint where teams build functional hardware and software prototypes in one sleepless weekend, judged strictly on working code and working circuits."* | **Tool #03: Pulsebotics Telemetry**<br>LoRa: `868 MHz LoRa`<br>Coordinates: `LAT: 23.0784° N, LON: 77.0125° E`<br>Status: `SEHORE MUD TEST PASS`<br>Tags: `["Rapid Prototyping", "Peer Mentorship", "Zero Slide Decks"]` |
| **Step 05** | `PRODUCTION DEPLOYS` \| `LATE 2026` | Title: **Publishing Open Source Crates & Prototypes**<br>Subtitle: *National Hackathons & Public Releases* | *"Deploying production software crates, open-sourcing hardware schematics, and representing VIT Bhopal in national innovation challenges and tech fests."* | **Tool #05: Supercharged Reactor**<br>Status: `⚡ LIVE`<br>Tags: `["Open-Source Repos", "Tech-Fest Exhibits", "Student Products"]` |

---

### 4.5 Featured Builds Section
* **Files:** [`src/pages/home/sections/SelectedWorks.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/SelectedWorks.tsx) & [`src/data/projects.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/projects.ts)

| Project Number & ID | Title & Tags | Description | Specs (Need 3 per project) | Links Needed |
| :--- | :--- | :--- | :--- | :--- |
| **001 (`chakravyuh`)** | **Chakravyuh**<br>`Game`, `Web`, `Multiplayer`, `Puzzle` | *"A multiplayer espionage puzzle game that combines strategy, deduction, and teamwork. Players collaborate to solve complex challenges, decode encrypted messages, and outwit opponents in a race against time."* | Currently only has 1: `Status: Completed`.<br>**Provide 2 more:**<br>1. Tech Stack (e.g. `Node / WebSocket`)<br>2. Type (e.g. `Multiplayer Web`) | Has GitHub: `https://github.com/fyiclub-vitb/Chakravyuh`<br>**Missing:** Live Demo URL (if hosted) |
| **002 (`worklin`)** | **Worklin**<br>`Open Source`, `Workspace`, `Productivity`, `Collaborative` | *"An open-source workspace platform inspired by Notion. WorkLin combines block-based editing with real-time collaboration, AI assistance, and enterprise-grade features."* | Currently only 1: `Status: Completed`.<br>**Provide 2 more:**<br>1. Tech Stack (e.g. `Next.js / Tailwind`)<br>2. License (e.g. `MIT Open Source`) | Has Live Demo: `https://worklin-fyi.vercel.app/`<br>**Missing:** GitHub Repo URL |
| **003 (`schedlyx`)** | **Schedlyx**<br>`Web`, `Scheduling`, `Management`, `AI` | *"An open-source platform for scheduling people, managing events, and coordinating registrations, from 1-on-1 meetings to hackathons, workshops, and group sessions."* | Currently only 1: `Status: Completed`.<br>**Provide 2 more:**<br>1. Tech Stack (e.g. `React / Firebase`)<br>2. Target (e.g. `Campus Events`) | Has Live Demo: `https://schedlyx-fyi.vercel.app/`<br>**Missing:** GitHub Repo URL |
| **004 (`swiftcheck-fyi`)** | **Swiftcheck**<br>`Attendance`, `Management`, `Automation` | *"An attendance management platform built to streamline campus operations. SwiftCheck replaces manual attendance with an automated system that saves time, reduces errors, and provides useful insights."* | Currently only 1: `Status: Completed`.<br>**Provide 2 more:**<br>1. Tech Stack (e.g. `React / Express`)<br>2. Impact (e.g. `Campus Automation`) | Has Live Demo: `https://swiftcheck-fyi.vercel.app/`<br>**Missing:** GitHub Repo URL |
| **005 (`fyi`)** | **FYI-WEBSITE**<br>`Web`, `Community`, `Interactive` | *"The official website of FYI Club at VIT Bhopal, a space for students to explore technology and innovation, and to find the club's projects and events."* | Currently only 1: `Status: Completed`.<br>**Provide 2 more:**<br>1. Tech Stack (e.g. `React / Vite / Tailwind`)<br>2. Status (e.g. `Production Live`) | Has GitHub: `https://github.com/fyiclub-vitb/FYI-CLUB-WEBSITE`<br>Has Live Demo: `https://fyiclubvitbpl.web.app/` |

---

### 4.6 Activities / Sprints Section
* **Files:** [`src/pages/home/sections/ActivitiesGuilds.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/ActivitiesGuilds.tsx) & [`src/data/activities.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/activities.ts)

| Sprint # | Title | Description | Format Stamp |
| :--- | :--- | :--- | :--- |
| **Sprint 01** | `DISCOVER` | *"Deconstructing internet protocols, studying raw browser engines, compiler AST explorations, and system architecture deep-dives."* | `Weekly Whitepaper Jams` |
| **Sprint 02** | `LEARN` | *"Hands-on bare-metal C workshops, WebGL fragment shader math masterclasses, and peer design critiques without egos."* | `Intensive Masterclasses` |
| **Sprint 03** | `EXPERIMENT` | *"Hardware shipathons, edge AI model testing, custom sensor soldering, and fast fail-first rapid prototyping."* | `Solder & Ship Weekends` |
| **Sprint 04** | `SHIP` | *"Deploying open-source packages, releasing live web products, and entering hackathons to solve actual campus challenges."* | `Live Production Releases` |

---

### 4.7 Upcoming Events Section (Homepage Ticket Passes)
* **Files:** [`src/pages/home/sections/UpcomingEvents.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/UpcomingEvents.tsx) & [`src/data/events.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/events.ts)

| Pass / Event # | Tag & Date Stamp | Event Title | Description | Location Stamp |
| :--- | :--- | :--- | :--- | :--- |
| **Pass 01 (`hack-night`)** | `DUMMY SHIPATHON`<br>`PREVIEW` | `HACK_NIGHT 0x07 • 36-HR SPRINT [DUMMY]` | *"[DUMMY PREVIEW] Zero PowerPoint presentations allowed. Turn up with a clean repo and an idea that borders on impractical. Pizza, chai, and GPU compute provided."* | `LOC: Central Block [SAMPLE]` |
| **Pass 02 (`webgl-shaders`)** | `DUMMY MASTERCLASS`<br>`PREVIEW` | `WEBGL & SHADER CRAFT • 101 [DUMMY]` | *"[DUMMY PREVIEW] Demystifying GLSL fragment math, raymarching volumetric noise, and writing fluid Canvas 2D/3D simulations with zero framework bloat."* | `LOC: Lab 02 [SAMPLE]` |
| **Pass 03 (`rover-run`)** | `DUMMY FIELD RUN`<br>`PREVIEW` | `ROVER FIELD RUN • SEHORE [DUMMY]` | *"[DUMMY PREVIEW] Taking Pulsebotics rover out of the lab and into rough agricultural topography. Testing LoRa mesh packets and obstacle avoidance in live terrain."* | `LOC: Sehore Testbed [SAMPLE]` |

> ⚠️ **Content Team Action:** Replace all 3 passes with **real upcoming or past club events** (Real Title, Real Date like `MARCH 28-29`, Real Description, Real Campus Venue like `Audi 2` or `Lab 304`).

---

### 4.8 Core Builders Section
* **File:** [`src/pages/home/sections/GuildTeam.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/GuildTeam.tsx)

| Element Name | Current Line / Text | Content Team Action |
| :--- | :--- | :--- |
| **Section Tag** | `05 • ARCHITECTS & SQUADS` | Section stamp |
| **Section Title** | `OUR CORE BUILDERS` | Main heading |
| **Subtitle** | *"No corporate titles. Executive Council & 6 functional squads of student builders."* | Subheading |
| **4 Leadership Cards** | Loaded live from Firebase Firestore `teamMembers` collection. If empty: *"Approved team profiles will appear here."* | Collect details for: President, Vice President, Technical Lead, and Design Lead. |
| **CTA Button** | `VIEW ALL TEAM PROFILES & 6 FUNCTIONAL TEAMS ↗` | Links to `/team` |

---

### 4.9 Frequently Asked Questions (FAQ Section)
* **Files:** [`src/pages/home/sections/FaqSection.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/FaqSection.tsx) & [`src/data/faqs.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/faqs.ts)

| Question # | Question | Current Answer |
| :--- | :--- | :--- |
| **Q1 (`q1`)** | *Can freshers join right away?* | *"Yes. We don't care about your resume, your CGPA, or how many generic online certificates you've stockpiled. We care if you are genuinely curious about making things work and willing to learn fast."* |
| **Q2 (`q2`)** | *Is FYI strictly a software club?* | *"No. We love bare-metal microcontrollers, 3D printing, autonomous robotics, and shader aesthetics just as much as backend Rust and TypeScript. If it computes, moves, or looks incredible, it belongs here."* |
| **Q3 (`q3`)** | *How do weekly sprints work?* | *"Sprints are hands-on work sessions focused on building actual projects and discussing whitepapers. We respect exam periods strictly, but during active project seasons, we build together on campus."* |
| **Q4 (`q4`)** | *What skills do I need to apply?* | *"Curiosity, consistency, and a desire to build. Whether you are starting out or already writing code and soldering boards, FYI is a collaborative space to grow together."* |

---

### 4.10 Join CTA Section
* **File:** [`src/pages/home/sections/JoinSection.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/JoinSection.tsx)

| Element Name | Current Line / Text | Content Team Action |
| :--- | :--- | :--- |
| **Status Badge** | `COHORT 2026 ADMISSIONS ROLLING` | Admissions indicator |
| **Monumental Title** | `WANT TO BUILD REAL THINGS WITH US?` | Big orange CTA header |
| **Lead Paragraph** | *"Drop your GitHub, your project sketches, or your weird experiments. No memorized coding trivia. We want builders who genuinely give a damn."* | Call to action copy |
| **Button Text** | `APPLY FOR COHORT 2026 ↗` | Opens modal |
| **Black Tag Pill** | `NO RESUME BUZZWORDS PERMITTED` | Anti-fluff badge |

---

## 5. About Page (`/about`)
* **File:** [`src/pages/about/AboutPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/about/AboutPage.tsx)

| Element Name | Current Text / Content | Required Action from Content Team |
| :--- | :--- | :--- |
| **Page Header Tag** | `01 • ORIGIN & MANIFESTO • FYI CLUB VIT BHOPAL` | Keep or refine |
| **Page Header Badge** | `100% STUDENT PRODUCED` | Keep or refine |
| **Page Header Title** | `WE REFUSED TO WAIT FOR PERMISSION.` | Keep or refine |
| **Page Header Subtitle** | *"The unfiltered backstory of how four sleep-deprived students turned hostel chai debates into the Fraternity of Young Innovators (FYI), VIT Bhopal University's premier innovation guild."* | Provide real founding backstory if different |
| **Sidebar Polaroid Photo** | Stock Google photo with caption: *"Where breadboards smoke and the real learning begins."* (Stamp: `LAB 02 • 03:14 AM`) | **Provide 1 real photograph** of students working in the club lab or workshop session |
| **Chapter Coordinates** | `Kothri Kalan, Sehore Highway, Madhya Pradesh 466114. Operational HQ: Central Innovation Block Lab 02.` | Verify official club room/lab number |

---

## 6. Projects Page (`/projects`)
* **File:** [`src/pages/projects/ProjectsPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/projects/ProjectsPage.tsx)

| Element Name | Current Text / Content | Required Action from Content Team |
| :--- | :--- | :--- |
| **Page Header Tag** | `02 • SHIPPED WEB & SOFTWARE BUILDS • FYI CLUB VIT BHOPAL` | Verified |
| **Page Header Title** | `WHAT WE HAVE BUILT` | Verified |
| **Page Header Subtitle** | *"Multiplayer puzzle games, collaborative workspaces, smart event scheduling, campus attendance automation, and our official club platform — built and shipped by students at FYI Club, VIT Bhopal University."* | Update list of project categories |
| **Showcase Banner** | `[Showcase your Build !] — Cohort 2026 builds are in development. SUBMIT A BUILD ↗` | Keep or announce active cohort projects |
| **Bottom Pitch Banner** | Heading: `BRING YOUR PROTOTYPE TO FYI GUILD`<br>Subtext: *"We provide dev boards, pair you with student engineers, and help ship working builds."*<br>Button: `PITCH A PROJECT ↗` | Callout for students with project ideas |

---

## 7. Events Page (`/events`)
* **File:** [`src/pages/events/EventsPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/events/EventsPage.tsx)

| Element Name | Current Text / Content | Required Action from Content Team |
| :--- | :--- | :--- |
| **Page Header Tag** | `03 • SESSIONS & HACKATHONS • FYI CLUB VIT BHOPAL` | Verified |
| **Page Header Title** | `GATHERINGS, SHIPATHONS & DEPLOYS` | Verified |
| **Page Header Subtitle** | *"Claim your pass to FYI Club's 36-hour sprint runs, bare-metal shader masterclasses, and tech hackathons at VIT Bhopal University."* | Verified |
| **Event Passes List** | Powered by `src/data/events.ts` (Currently has 3 dummy events: `HACK_NIGHT`, `WEBGL SHADERS`, `ROVER FIELD RUN`) | **Provide 3–6 real events** with actual dates, topics, and campus venues |
| **Sprint Methodologies**| Powered by `src/data/activities.ts` (DISCOVER, LEARN, EXPERIMENT, SHIP) | Confirm the 4 sprint models |

---

## 8. Team Page (`/team`)
* **File:** [`src/pages/team/TeamPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/team/TeamPage.tsx)

| Element Name | Current Text / Content | Required Action from Content Team |
| :--- | :--- | :--- |
| **Page Header Tag** | `04 • ARCHITECTS & INSTIGATORS • FYI CLUB VIT BHOPAL` | Verified |
| **Page Header Title** | `OUR SQUADS & LEADERSHIP` | Verified |
| **Page Header Subtitle** | *"Meet the Executive Council and 6 core functional teams leading software, hardware, creative craft, and campus operations at FYI Club, VIT Bhopal University."* | Verified |
| **7 Squad Filter Tabs** | `ALL`, `Executive Council`, `Technical Team`, `Design & Content`, `Event Management`, `Photography`, `PR & Outreach`, `Social Media` | Verified list of official departments |
| **The 6 Squad Cards** | Squad 01 to 06 breakdown cards at bottom | Confirm member counts and team descriptions |
| **Recruitment Callout**| Heading: `WANT TO JOIN A SPECIFIC FYI SQUAD?`<br>Subtext: *"Admissions for freshmen and sophomores are rolling across Technical, Design, Events, Photography, PR, and Social Media."* | Verified |

---

## 9. Gallery Page (`/gallery`)
* **File:** [`src/pages/gallery/GalleryPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/gallery/GalleryPage.tsx)

| Element Name | Current Text / Content | Required Action from Content Team |
| :--- | :--- | :--- |
| **Page Header Tag** | `05 • CLUB ARCHIVE • FYI CLUB VIT BHOPAL` | Verified |
| **Page Header Title** | `THE 2 AM LAB LOGS` | Verified |
| **Page Header Subtitle** | *"Raw visual evidence of what happens when FYI Club students at VIT Bhopal skip PowerPoint pitches and build directly on the workbench."* | Verified |
| **Photo P1** | Title: `MIDNIGHT COMPILER DEBUG`<br>EXIF: `02:48 AM • SHOT ON PIXEL`<br>Stamp: `BLOCK 02 LAB`<br>Caption: *"We fixed the packet drops with two capacitors and pure willpower."* | **Provide real Photo 1** (file, title, real date/venue, caption) |
| **Photo P2** | Title: `PULSEBOTICS RURAL MUD RUN`<br>EXIF: `04:15 PM • SEHORE HIGHWAY`<br>Stamp: `FIELD TEST #04`<br>Caption: *"Field-testing custom LoRa antennas across Sehore farming district."* | **Provide real Photo 2** |
| **Photo P3** | Title: `NEUROCANVAS SHADER TEST`<br>EXIF: `01:22 AM • WEBGL 2.0`<br>Stamp: `BENCHMARK PASS`<br>Caption: *"Running 60fps local diffusion shaders inside browser memory."* | **Provide real Photo 3** |
| **Photo P4** | Title: `AETHER OS PEER ROUTING`<br>EXIF: `11:58 PM • RUST CORE`<br>Stamp: `ZERO CENTRAL RELAY`<br>Caption: *"Distributed mesh network topology connecting 128 campus peers."* | **Provide real Photo 4** |

---

## 10. Join Page (`/join`) & Application Modal
* **Files:** [`src/pages/join/JoinPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/join/JoinPage.tsx) & [`src/components/common/JoinModal.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/common/JoinModal.tsx)

| Element Name | Current Text / Content | Required Action from Content Team |
| :--- | :--- | :--- |
| **Page Header Tag** | `06 • COHORT 2026 ADMISSIONS • FYI CLUB VIT BHOPAL` | Verified |
| **Page Header Title** | `APPLY TO JOIN THE GUILD` | Verified |
| **Page Header Subtitle** | *"No memorized syntax trivia. Tell us what you build, break, or solder late into the night. Join the Fraternity of Young Innovators at VIT Bhopal University."* | Verified |
| **Dossier Form Header** | `// FRESHMEN & SOPHOMORES WELCOME` \| `CANDIDATE DOSSIER` | Form title |
| **Wing Dropdown Options**| 1. `Software & Systems (Rust, TypeScript, Mesh Networking)`<br>2. `Hardware & Autonomous (STM32, ROS 2, PCB Layout)`<br>3. `Design & Creative (WebGL Shaders, 3D, Brutalist Editorial)`<br>4. `Ecosystem & Growth (Bounties, Seed Grants)` | **Recommended:** Update to match the 6 official squads: Technical, Design & Content, Events, Photography, PR, Social Media. |
| **Prompt Field** | *"WHAT IS SOMETHING IMPRACTICAL YOU WANT TO BUILD?"* (Placeholder: *"e.g. A localized P2P chat that transmits over audio frequencies in lecture halls..."*) | Application prompt question |
| **Evaluation Criteria** | **We Care About:** *"Obsessive curiosity, building things unprompted, staying up late to fix weird compiler bugs."*<br>**We Do Not Care About:** *"CGPA numbers, corporate resume templates, or stockpiled online certificate badges."* | Review and confirm criteria |

---

## 11. Central Data Files Guide for Developers

When the content team hands back the real copy, here are the files where each piece of data is updated:

1. **Club Core Identity & Social Links:** [`src/data/clubMeta.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/clubMeta.ts)
2. **Projects Portfolio:** [`src/data/projects.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/projects.ts)
3. **Events & Hackathons:** [`src/data/events.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/events.ts)
4. **Roadmap & Milestones:** [`src/data/roadmap.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/roadmap.ts)
5. **Activities & Sprints:** [`src/data/activities.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/activities.ts)
6. **FAQs:** [`src/data/faqs.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/faqs.ts)
7. **Team Members:** Input directly via the internal portal [`/admin`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/admin/AdminPage.tsx) or seeded in Firebase Firestore.
8. **Gallery Photos:** Upload image files to `src/assets/gallery/` and list in [`src/pages/gallery/GalleryPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/gallery/GalleryPage.tsx).
