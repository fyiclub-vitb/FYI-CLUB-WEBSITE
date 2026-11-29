// ============================================================================
// DYNAMIC TEMPORAL SYSTEM (Zero hardcoded year maintenance)
// Automatically updates every year across the entire website & portal
// ============================================================================
export const CURRENT_YEAR = new Date().getFullYear();
export const CURRENT_COHORT = `COHORT ${CURRENT_YEAR}`;

export const getCopyrightNotice = () => `© ${CURRENT_YEAR} FYI.VITBHOPAL.`;
export const VIT_EMAIL_PLACEHOLDER = 'Enter your VIT Bhopal email';

export const CLUB_META = {
  name: "FYI BHOPAL",
  fullName: "Fraternity of Young Innovators",
  campus: "VIT Bhopal University",
  domain: "https://fyiclubvitbpl.web.app",
  established: "EST. 2024",
  status: "STATUS: BUILDING WEIRD & USEFUL THINGS ⚡",
  motto: "IDEAS. INNOVATION. IMPACT.",
  tagline: "Empowering Visionaries, Igniting Innovation, and Shaping the Future.",
  heroSubtitle: "IDEAS. INNOVATION. IMPACT.",
  narrative: "A student-driven community bringing together people interested in innovation, technology, creativity, entrepreneurship, event management, and collaborative problem-solving. We build hands-on projects, organize hackathons, and host knowledge-sharing sessions.",
  orgSummary: "A student-driven community bringing together people interested in innovation, technology, creativity, entrepreneurship, event management, and collaborative problem-solving.",
  activities: "Hands-on projects, hackathons, and knowledge-sharing sessions.",
  joinCtaLine: "Be a Young Innovator. Have an idea? Want to create something meaningful? Find your place in FYI.",
  facultyCoordinators: [
    {
      name: "Dr. Xavier Suresh",
      role: "Faculty Coordinator",
      designation: "Faculty Coordinator • FYI Club",
      department: "VIT Bhopal University",
      initials: "XS",
      avatarBg: "bg-brand-cyan",
      textColor: "text-primary",
      roleBg: "bg-brand-orange text-white",
      bio: "Guiding student initiatives, fostering technological innovation, and mentoring cross-disciplinary projects at VIT Bhopal.",
    },
    {
      name: "Dr. Siddhartha Maiti",
      role: "Faculty Coordinator",
      designation: "Faculty Coordinator • FYI Club",
      department: "VIT Bhopal University",
      initials: "SM",
      avatarBg: "bg-brand-yellow",
      textColor: "text-primary",
      roleBg: "bg-primary text-white",
      bio: "Advising research and development endeavors, student hackathons, and hands-on technical ventures.",
    },
  ],
  socials: {
    instagram: "https://www.instagram.com/fyivitbhopal/",
    linkedin: "https://www.linkedin.com/company/fyiclub",
    github: "https://github.com/fyiclub-vitb",
    discord: "https://discord.gg/fyivitbhopal",
  },
  // Genuine, verified club telemetry (no synthetic stats)
  metrics: [
    { stamp: "CAMPUS", value: "VIT", label: "Bhopal Chapter", highlight: false },
    { stamp: "ESTABLISHED", value: "2024", label: "Student Innovation Guild", highlight: false },
    { stamp: CURRENT_COHORT, value: "OPEN", label: "Rolling Admissions", highlight: true },
    { stamp: "GOAL", value: "100%", label: "Hands-on Code & Hardware", highlight: "yellow" },
  ],
  rules: [
    {
      num: "RULE 01",
      badgeColor: "bg-primary text-white",
      title: "The Syllabus is Not a Ceiling",
      desc: "If classroom theory stops at basics, we explore kernel concepts, custom network protocols, and real embedded microcontrollers."
    },
    {
      num: "RULE 02",
      badgeColor: "bg-brand-orange text-white",
      title: "Good Code Needs Solder Smoke",
      desc: "Software gets exciting when connected to the physical world. We bridge web interfaces with microcontrollers, sensors, and robotics."
    },
    {
      num: "RULE 03",
      badgeColor: "bg-brand-cyan text-primary",
      title: "Aesthetics Are Not Optional",
      desc: "High-speed systems without aesthetic taste are incomplete. We reject generic Bootstrap templates and sterile enterprise dashboards."
    },
    {
      num: "RULE 04",
      badgeColor: "bg-primary text-white",
      cardBg: "bg-brand-yellow",
      title: "If It Runs, Deploy It",
      desc: "No code trapped on localhost forever. Ship the public URL, release the repo, publish the hardware schematic."
    }
  ]
};

// ============================================================================
