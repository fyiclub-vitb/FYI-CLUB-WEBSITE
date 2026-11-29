# FYI Club Website — Comprehensive Content Audit & Replacement Guide

**Target Project:** FYI Club Website (VIT Bhopal University Chapter)  
**Document Purpose:** Complete page-by-page and file-by-file specification of all dummy, placeholder, and preview content across the website, detailing the exact data, copy, images, and links needed to replace them.

---

## Quick Navigation Index

1. [Events Page & Home Events Section (`events.ts`, `EventsPage.tsx`, `UpcomingEvents.tsx`)](#1-events--workshops-schedule)
2. [Gallery Page (`GalleryPage.tsx`)](#2-club-gallery--visual-archives)
3. [About Page, Manifesto & Club Metadata (`AboutPage.tsx`, `ManifestoSection.tsx`, `clubMeta.ts`)](#3-about-page-manifesto--core-metadata)
4. [Projects Page & Featured Builds (`projects.ts`, `ProjectsPage.tsx`, `SelectedWorks.tsx`)](#4-projects--experiments-portfolio)
5. [Team Page & Leadership Roster (`team.ts`, `TeamPage.tsx`, `GuildTeam.tsx`, `AdminPage.tsx`)](#5-team--squads-leadership)
6. [Roadmap & Interactive Conduit (`roadmap.ts`, `BulbWireRoadmap.tsx`)](#6-club-roadmap--milestones)
7. [Activities & Sprints (`activities.ts`, `ActivitiesGuilds.tsx`)](#7-activities--sprints)
8. [Frequently Asked Questions (`faqs.ts`, `FaqSection.tsx`)](#8-frequently-asked-questions)
9. [Join Portal & Application Modal (`JoinPage.tsx`, `JoinModal.tsx`, `types/index.ts`)](#9-join--membership-portal)
10. [Site-wide Layout, Navigation & Footer (`Navbar.tsx`, `Footer.tsx`, `BrandPoster.tsx`)](#10-navigation-footer--brand-posters)
11. [Master Content Submission Checklist](#11-master-content-submission-checklist)

---

## 1. Events & Workshops Schedule

### Files Involved

* 📄 [`src/data/events.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/events.ts) — Source data array `EVENTS`
* 📄 [`src/pages/events/EventsPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/events/EventsPage.tsx) — Dedicated Events route (`/events`)
* 📄 [`src/pages/home/sections/UpcomingEvents.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/UpcomingEvents.tsx) — Homepage ticket passes section

### Current Dummy Content Found

```typescript
// Currently in src/data/events.ts
{
  id: "hack-night",
  tag: "DUMMY SHIPATHON",
  date: "PREVIEW",
  title: "HACK_NIGHT 0x07 • 36-HR SPRINT [DUMMY]",
  description: "[DUMMY PREVIEW] Zero PowerPoint presentations allowed. Turn up with a clean repo...",
  location: "LOC: Central Block [SAMPLE]"
},
{
  id: "webgl-shaders",
  tag: "DUMMY MASTERCLASS",
  date: "PREVIEW",
  title: "WEBGL & SHADER CRAFT • 101 [DUMMY]",
  description: "[DUMMY PREVIEW] Demystifying GLSL fragment math, raymarching volumetric noise...",
  location: "LOC: Lab 02 [SAMPLE]"
},
{
  id: "rover-run",
  tag: "DUMMY FIELD RUN",
  date: "PREVIEW",
  title: "ROVER FIELD RUN • SEHORE [DUMMY]",
  description: "[DUMMY PREVIEW] Taking Pulsebotics rover out of the lab and into rough agricultural topography...",
  location: "LOC: Sehore Testbed [SAMPLE]"
}
```

* In `UpcomingEvents.tsx`: Banner reads `[SAMPLE SCHEDULE • DUMMY CONTENT] — Sample event schedule for layout preview. Official 2026 calendar dates will be announced soon.`

### Real Content & Information Needed

For each event item in `EVENTS` (recommend 3 to 6 actual events):

| Field | Description & Exact Format | Example Value |
| :--- | :--- | :--- |
| `id` | Unique slug string (kebab-case) | `"inaugural-hackathon-2026"` |
| `tag` | Category badge (2-3 words uppercase) | `"FLAGSHIP HACKATHON"` or `"DEV WORKSHOP"` |
| `tagBg` | Tailwind styling classes | `"bg-brand-orange text-white"` |
| `date` | Actual Date or schedule timeframe | `"MARCH 28-29"` or `"EVERY SATURDAY"` |
| `dateBg` | Date pill background | `"bg-brand-yellow text-primary"` |
| `title` | Full official event title | `"FYI HACK_SPRINT '26 • 24-HR BUILD"` |
| `description` | 1–2 punchy sentences describing event topic, who can attend, what they will build/learn | `"A 24-hour sprint where students build web, AI, and IoT solutions. Mentors, meals, and participation certificates provided."` |
| `location` | Campus venue or digital platform | `"LOC: Audi-2 / Lab 304"` or `"LOC: Discord & GMeet"` |

---

## 2. Club Gallery & Visual Archives

### Files Involved

* 📄 [`src/pages/gallery/GalleryPage.tsx`] — Main Gallery route (`/gallery`)

### Current Dummy Content Found

* All 4 entries (`p1`, `p2`, `p3`, `p4`) use temporary `googleusercontent.com` placeholder URLs.
* Labels like `PULSEBOTICS RURAL MUD RUN`, `AETHER OS PEER ROUTING`, `EXIF: 02:48 AM • SHOT ON PIXEL`.

### Real Content & Information Needed

Collect 4 to 8 authentic photographs from real club meetings, hackathons, orientations, workshops, or lab work sessions:

| Photo Field | Description & Requirement | Real Example Needed |
| :--- | :--- | :--- |
| `id` | Unique ID (`p1`, `p2`, ...) | `"photo-orientation-2025"` |
| `title` | Bold uppercase headline | `"FRESHERS INDUCTION & WORKSHOP"` |
| `caption` | Authentic 1-sentence quote or story | `"Over 120 students assembled for our first open-source git & web workshop."` |
| `exif` | Camera stamp / time / date | `"FEB 15, 2025 • CAMPUS AUDITORIUM"` |
| `stamp` | Brutalist corner label | `"FLAGSHIP EVENT"` / `"LAB SPRINT"` |
| `stampBg` | Color badge class | `"bg-brand-cyan text-primary"` |
| `imgUrl` | File path in `src/assets/gallery/` or high-speed CDN image link | `"/assets/gallery/orientation-2025.webp"` (Aspect ratio 4:3 or 16:10, compressed webp) |
| `rotate` | Tilt styling | `"-rotate-1"`, `"rotate-2"`, `"-rotate-2"`, `"rotate-1"` |

---

## 3. About Page, Manifesto & Core Metadata

### Files Involved

* 📄 [`src/pages/about/AboutPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/about/AboutPage.tsx) — About route (`/about`)
* 📄 [`src/pages/home/sections/ManifestoSection.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/ManifestoSection.tsx) — Homepage story section
* 📄 [`src/data/clubMeta.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/clubMeta.ts) — Master club metadata object

### Current Dummy / Placeholder Content Found

1. **Placeholder Photo in Polaroid Card:**
   * Both `AboutPage.tsx` (line 57) and `ManifestoSection.tsx` (line 83) embed a Google User Content dummy stock photo with caption: `"Midnight lab work" / "Where breadboards smoke and the real learning begins."`
2. **Social Media URLs in `clubMeta.ts`:**
   * Instagram: `https://www.instagram.com/fyivitbhopal/` (Check if valid/active)
   * LinkedIn: `https://www.linkedin.com/company/fyiclub` (Verify company page slug)
   * GitHub: `https://github.com/fyiclub-vitb` (Verify official organization handle)
   * Discord: `https://discord.gg/fyivitbhopal` (Placeholder link — needs active permanent invite URL)
3. **Campus Coordinates in `AboutPage.tsx`:**
   * `"Operational HQ: Central Innovation Block Lab 02."` — Needs confirmation of actual room / lab / club space.

### Real Content & Information Needed

* [ ] **Real Club Action Photo:** A crisp photo of your core team working, brainstorming, or conducting a session to replace the stock link in both `AboutPage.tsx` and `ManifestoSection.tsx`.
* [ ] **Accurate Social Links:**
  * Active permanent Discord invite link (e.g. `https://discord.gg/your-real-code`).
  * Official LinkedIn organization URL.
  * Official GitHub organization URL.
  * Official Instagram handle.
* [ ] **Club Rules / Principles (4 Rules in `CLUB_META.rules`):**
  * Rule 01: `"The Syllabus is Not a Ceiling"`
  * Rule 02: `"Good Code Needs Solder Smoke"`
  * Rule 03: `"Aesthetics Are Not Optional"`
  * Rule 04: `"If It Runs, Deploy It"`
  * *Action:* Confirm whether to keep these 4 core tenets or replace them with your club's official constitution points.
* [ ] **Founding Year & Narrative:**
  * Confirm whether the founding year is 2024 or earlier/later.
  * Faculty Coordinator / DSW Advisor name & designation if you wish to acknowledge them.

---

## 4. Projects & Experiments Portfolio

### Files Involved

* 📄 [`src/data/projects.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/projects.ts) — Data list `PROJECTS`
* 📄 [`src/pages/projects/ProjectsPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/projects/ProjectsPage.tsx) — Main Projects route (`/projects`)
* 📄 [`src/pages/home/sections/SelectedWorks.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/SelectedWorks.tsx) — Homepage Featured Builds

### Current Status & Missing Elements

The 5 existing projects are genuine student works, but several fields are incomplete:

1. **Chakravyuh (`001`)**:
   * Has `repoUrl`: `https://github.com/fyiclub-vitb/Chakravyuh`
   * **Missing:** `demoUrl` (live playable link if hosted).
   * **Specs:** Only has 1 spec (`Status: Completed`). The UI layout has a 3-column specs grid, leaving 2 blank slots!
2. **Worklin (`002`)**:
   * Has `demoUrl`: `https://worklin-fyi.vercel.app/`
   * **Missing:** `repoUrl` (GitHub source repository link).
   * **Specs:** Only 1 spec (`Status: Completed`).
3. **Schedlyx (`003`)**:
   * Has `demoUrl`: `https://schedlyx-fyi.vercel.app/`
   * **Missing:** `repoUrl` (GitHub source repository link).
   * **Specs:** Only 1 spec (`Status: Completed`).
4. **Swiftcheck (`004`)**:
   * Has `demoUrl`: `https://swiftcheck-fyi.vercel.app/`
   * **Missing:** `repoUrl` (GitHub source repository link).
   * **Specs:** Only 1 spec (`Status: Completed`).
5. **FYI-WEBSITE (`005`)**:
   * Has both `repoUrl` and `demoUrl`.
   * **Specs:** Only 1 spec (`Status: Completed`).

### Real Content & Information Needed

For each of the 5 projects (and any new projects to add):

* [ ] **3 Specs per project** to fill the 3-column brutalist card grid:
  * Spec 1: `label: "STATUS"`, `value: "LIVE"` or `"COMPLETED"`
  * Spec 2: `label: "TECH STACK"`, `value: "NEXT.JS / TS"` or `"REACT / FIREBASE"`
  * Spec 3: `label: "TYPE"`, `value: "OPEN SOURCE"` or `"CAMPUS UTILITY"`
* [ ] **Complete Links:**
  * Both `repoUrl` (GitHub repo link) AND `demoUrl` (Vercel/Firebase live deployment link) wherever available.
* [ ] **High-Resolution Mockup Screenshots:**
  * Clean UI screenshots (16:10 aspect ratio) saved to `src/assets/images/` to ensure crisp rendering on retina displays.

---

## 5. Team & Squads Leadership

### Files Involved

* 📄 [`src/data/team.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/team.ts) — Mapping logic & types
* 📄 [`src/pages/team/TeamPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/team/TeamPage.tsx) — Main Team route (`/team`)
* 📄 [`src/pages/home/sections/GuildTeam.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/GuildTeam.tsx) — Homepage Featured Builders
* 📄 [`src/pages/admin/AdminPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/admin/AdminPage.tsx) — Internal profile editor & Firebase approval system

### Current Status

* Team data is fetched live from the Firebase Firestore `teamMembers` collection where `isPublished == true`.
* If Firebase has no approved members, both `/team` and the homepage show empty states: `"No approved team profiles yet."`

### Real Content & Information Needed

To populate your full roster, you need the member data for the **Executive Council** and the **6 Core Squads**:

#### The 7 Departments / Squads

1. `Executive Council` (President, Vice President, Secretary, Treasurer, Student Coordinator)
2. `Technical Team` (Leads, Co-Leads, Core Members)
3. `Design & Content` (Leads, Co-Leads, Core Members)
4. `Event Management` (Leads, Co-Leads, Core Members)
5. `Photography` (Leads, Co-Leads, Core Members)
6. `PR & Outreach` (Leads, Co-Leads, Core Members)
7. `Social Media` (Leads, Co-Leads, Core Members)

#### Exact Data Fields Needed per Member

| Field | Type | Description & Example |
| :--- | :--- | :--- |
| `name` | String | Full name (e.g. `"Aryan Sharma"`) |
| `department` | Enum | Exact department from the 7 listed above |
| `position` | Enum | `'President'` \| `'Vice President'` \| `'Secretary'` \| `'Treasurer'` \| `'Student Coordinator'` \| `'Lead'` \| `'Co-Lead'` \| `'Core Member'` |
| `specialty` | String | Short technical role (e.g. `"Full-Stack Architecture"`, `"Visual Design"`, `"Operations"`) |
| `quote` | String | A personal quote or builder motto (15–25 words) |
| `handle` | String | Instagram handle with `@` (e.g. `"@aryan.builds"`) |
| `linkedin` | URL | Full LinkedIn profile URL (e.g. `"https://linkedin.com/in/aryansharma"`) |
| `photoDriveId` / `photoUrl` | Drive ID or URL | Google Drive file ID or public photo link |

> **How to Publish Team Members:**  
> Use the `/admin` portal (sign in with your authorized `@vitbhopal.ac.in` owner email) to publish member submissions directly to Firestore, or seed the `teamMembers` collection.

---

## 6. Club Roadmap & Milestones

### Files Involved

* 📄 [`src/data/roadmap.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/roadmap.ts) — Milestone records `ROADMAP_MILESTONES`
* 📄 [`src/pages/home/sections/BulbWireRoadmap.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/BulbWireRoadmap.tsx) — Interactive animated conduit section

### Current Dummy / Prototype Data Found

1. **Interactive Node Mockup Text in `BulbWireRoadmap.tsx`:**
   * Step 03 Terminal Mockup: `> aether-mesh --discover-blocks`, `140,291 packets routed over Wi-Fi shadow`
   * Step 04 Rover Mockup: `PULSEBOTICS TELEMETRY • 868 MHz LoRa • LAT: 23.0784° N, LON: 77.0125° E • SEHORE MUD TEST PASS`
   * Step 02 Chip Mockup: `FYI-S3` IC package mockup
2. **Milestone Dates in `roadmap.ts`:**
   * Step 01: `JAN 2024` — "Founding the Fraternity of Young Innovators"
   * Step 02: `FALL 2024` — "Securing the Prototyping Workbench"
   * Step 03: `SPRING 2026` — "Cohort 2026 Open Admissions"
   * Step 04: `SUMMER 2026` — "First 36-Hour Hardware & Software Sprint"
   * Step 05: `LATE 2026` — "Publishing Open Source Crates & Prototypes"

### Real Content & Information Needed

* [ ] Review the 5 milestone dates and titles to align with your club's actual 2025–2026 academic calendar.
* [ ] Decide whether to keep the retro hardware/terminal aesthetic cards (Filament bulb, Terminal, LoRa Rover, Chip, Reactor) or update their subtitles with your actual upcoming club initiatives.

---

## 7. Activities & Sprints

### Files Involved

* 📄 [`src/data/activities.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/activities.ts) — Array `ACTIVITIES`
* 📄 [`src/pages/home/sections/ActivitiesGuilds.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/ActivitiesGuilds.tsx) — Homepage section
* 📄 [`src/pages/events/EventsPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/events/EventsPage.tsx) — Sprint Architectures breakdown

### Current Content Found

* Sprint 01: `DISCOVER` — "Deconstructing internet protocols, studying raw browser engines..." (`Weekly Whitepaper Jams`)
* Sprint 02: `LEARN` — "Hands-on bare-metal C workshops, WebGL fragment shader math..." (`Intensive Masterclasses`)
* Sprint 03: `EXPERIMENT` — "Hardware shipathons, edge AI model testing..." (`Solder & Ship Weekends`)
* Sprint 04: `SHIP` — "Deploying open-source packages, releasing live web products..." (`Live Production Releases`)

### Real Content & Information Needed

* [ ] Confirm if your club follows these 4 sprint cycles, or replace them with your actual weekly/monthly meeting rhythms (e.g. *Code Jams*, *UI Teardowns*, *Hardware Lab Sessions*, *Hackathon Prep*).

---

## 8. Frequently Asked Questions

### Files Involved

* 📄 [`src/data/faqs.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/data/faqs.ts) — Array `FAQS`
* 📄 [`src/pages/home/sections/FaqSection.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/FaqSection.tsx) — Homepage FAQ Accordion

### Current Content Found

* Q1: *"Can freshers join right away?"* (Answer explains no CGPA gatekeeping)
* Q2: *"Is FYI strictly a software club?"* (Answer details hardware/software blend)
* Q3: *"How do weekly sprints work?"* (Answer explains hands-on work sessions)
* Q4: *"What skills do I need to apply?"* (Answer highlights curiosity and consistency)

### Real Content & Information Needed

Add or refine FAQs to answer real questions new members ask at VIT Bhopal:

* [ ] *"How do recruitments / auditions work for freshers?"*
* [ ] *"Can students from non-CSE branches (Mechanical, BioTech, ECE) apply?"*
* [ ] *"Are there membership or registration fees?"* (Explicitly clarify free student membership)
* [ ] *"How do we get on-duty attendance / OD for attending FYI events?"*
* [ ] *"Where is the club room / how do members collaborate?"* (Mention Discord / campus labs)

---

## 9. Join & Membership Portal

### Files Involved

* 📄 [`src/pages/join/JoinPage.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/join/JoinPage.tsx) — Route `/join`
* 📄 [`src/components/common/JoinModal.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/common/JoinModal.tsx) — Popup modal
* 📄 [`src/types/index.ts`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/types/index.ts) — `JoinApplication` interface

### Discrepancy & Content Fix Needed

In `JoinPage.tsx` and `JoinModal.tsx`, the **Guild Interest dropdown** currently lists 4 custom categories:

```html
1. Software & Systems (Rust, TypeScript, Mesh Networking)
2. Hardware & Autonomous (STM32, ROS 2, PCB Layout)
3. Design & Creative (WebGL Shaders, 3D, Brutalist Editorial)
4. Ecosystem & Growth (Bounties, Seed Grants)
```

**Recommended Fix:** Update this dropdown to match your **6 official club teams**:

1. Technical Team (Software & Web/App Development)
2. Design & Content Team (UI/UX, Graphics, Video, Writing)
3. Event Management Team (Operations, Logistics, Venue Management)
4. Photography & Media Team (Event Coverage, Editing)
5. PR & Outreach Team (Sponsorships, Collaborations, Inter-college)
6. Social Media Team (Instagram, LinkedIn, Content Strategy)

---

## 10. Navigation, Footer & Brand Posters

### Files Involved

* 📄 [`src/components/layout/Navbar.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/layout/Navbar.tsx)
* 📄 [`src/components/layout/Footer.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/layout/Footer.tsx)
* 📄 [`src/pages/home/sections/BrandPoster.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/pages/home/sections/BrandPoster.tsx)
* 📄 [`src/components/common/RouteMetadata.tsx`](file:///c:/Users/sumit/OneDrive/Desktop/FYI%20CLUB%20WEBISTE/src/components/common/RouteMetadata.tsx)

### Verification Checklist

* [ ] **Navbar Status Pill:** `STATUS: BUILDING WEIRD & USEFUL THINGS ⚡` in `clubMeta.ts`. (Check if approved or needs change).
* [ ] **Footer Social Links:** Verify that the 4 external links in `Footer.tsx` point to your real accounts:
  * Instagram: `@fyivitbhopal`
  * LinkedIn: Company page
  * GitHub: Organization profile
  * Discord: Active invitation link
* [ ] **Official Contact Email:** Currently no direct email address is shown in the footer (only socials). Adding `fyi.vitbhopal@gmail.com` or official DSW club mail is recommended.
* [ ] **SEO Meta Tags (`RouteMetadata.tsx`):** Confirm official club title, description, and preview image URL.

---

## 11. Master Content Submission Checklist

Use this quick checklist to track your content gathering:

* [ ] **Events (`events.ts`):** 3–5 real upcoming or past event titles, dates, descriptions, venues.
* [ ] **Gallery (`GalleryPage.tsx`):** 4–8 authentic club workshop / hackathon photos (`.webp`).
* [ ] **About Page Photos (`AboutPage.tsx`, `ManifestoSection.tsx`):** 1 real lab/workshop photo.
* [ ] **Social Media Links (`clubMeta.ts`):** Verified Discord, LinkedIn, Instagram, and GitHub URLs.
* [ ] **Projects (`projects.ts`):** Add 3 specs each (Status, Tech Stack, Type) and add missing GitHub or Live Demo links.
* [ ] **Team Members (`/admin` / Firestore):** Names, positions, squads, photos, handles, LinkedIn links for Executive Council and 6 Squads.
* [x] **Join Dropdown (`JoinPage.tsx` & `JoinModal.tsx`):** Synced interest options with the 6 official squads (Technical Team, Design & Content, Event Management, Photography, PR & Outreach, Social Media).
* [ ] **FAQs (`faqs.ts`):** Confirm or update questions regarding freshers, OD, and recruitments.
* [ ] **Footer Contact (`Footer.tsx`):** Add official contact email.
