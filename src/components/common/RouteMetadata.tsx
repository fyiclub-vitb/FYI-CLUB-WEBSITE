import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://fyiclubvitbpl.web.app';
const DEFAULT_TITLE = 'FYI Club VIT Bhopal | Fraternity of Young Innovators (Official Tech Club)';
const DEFAULT_DESCRIPTION = 'Official website of FYI Club (Fraternity of Young Innovators) at VIT Bhopal University. Explore student innovation, software projects, hardware builds, hackathons, and workshops at VIT Bhopal.';
const DEFAULT_KEYWORDS = 'VIT Bhopal, VIT, FYI, FYI Club, FYI VIT Bhopal, Fraternity of Young Innovators, VIT Bhopal clubs, VIT student clubs, VIT Bhopal tech club, VIT Bhopal coding club, VIT Bhopal hackathon, VIT Bhopal University, DSW VIT Bhopal, FYI Bhopal, engineering clubs VIT Bhopal, student innovation guild';

interface RouteMeta {
  title: string;
  description: string;
  keywords?: string;
  breadcrumbName?: string;
}

const PAGE_METADATA: Record<string, RouteMeta> = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
    breadcrumbName: 'Home',
  },
  '/about': {
    title: 'About FYI Club | VIT Bhopal University (Fraternity of Young Innovators)',
    description: 'Learn about FYI Club (Fraternity of Young Innovators), the official student-run technology and innovation club under DSW at VIT Bhopal University. Discover our origin story, manifesto, and principles.',
    keywords: 'About FYI Club, VIT Bhopal club story, Fraternity of Young Innovators history, VIT Bhopal tech manifesto, DSW VIT Bhopal clubs, VIT Bhopal innovation chapter',
    breadcrumbName: 'About FYI Club',
  },
  '/projects': {
    title: 'Student Projects & Software Builds | FYI Club VIT Bhopal',
    description: 'Explore live web apps, multiplayer games, collaborative workspaces, and campus automation software built and open-sourced by students of FYI Club at VIT Bhopal University.',
    keywords: 'VIT Bhopal student projects, FYI Club projects, Chakravyuh game, Worklin workspace, Schedlyx scheduler, Swiftcheck attendance, VIT Bhopal open source, VIT tech projects',
    breadcrumbName: 'Projects',
  },
  '/events': {
    title: 'Hackathons & Technical Workshops | FYI Club VIT Bhopal Events',
    description: 'Participate in 36-hour sprint shipathons, WebGL shader masterclasses, and technical workshops hosted by FYI Club at VIT Bhopal University campus.',
    keywords: 'VIT Bhopal hackathons, FYI Club events, VIT Bhopal tech workshops, coding shipathons, WebGL masterclasses, VIT Bhopal student meetups',
    breadcrumbName: 'Events & Hackathons',
  },
  '/team': {
    title: 'Core Team & Leadership Squads | FYI Club VIT Bhopal',
    description: 'Meet the Executive Council and 6 functional student squads leading software engineering, hardware, creative design, and campus operations at FYI Club VIT Bhopal.',
    keywords: 'FYI Club team, VIT Bhopal student leaders, FYI executive council, VIT Bhopal technical squad, student coordinators VIT Bhopal',
    breadcrumbName: 'Team & Squads',
  },
  '/gallery': {
    title: 'Lab Archives & Photo Gallery | FYI Club VIT Bhopal',
    description: 'Browse authentic photographs and unedited lab dispatches from late-night student builds, hackathons, and hardware sessions at FYI Club VIT Bhopal University.',
    keywords: 'FYI Club gallery, VIT Bhopal lab photos, student hackathon gallery, VIT Bhopal campus life, hardware workshop photos',
    breadcrumbName: 'Gallery',
  },
  '/join': {
    title: 'Join FYI Club | VIT Bhopal University Student Admissions',
    description: 'Apply to join FYI Club (Fraternity of Young Innovators) at VIT Bhopal University. Open rolling admissions for freshmen and sophomores in software, hardware, design, and operations.',
    keywords: 'Join FYI Club, VIT Bhopal club recruitments, VIT Bhopal fresher club admissions, join tech club VIT Bhopal, FYI club application',
    breadcrumbName: 'Join FYI Club',
  },
};

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    if (property) element.setAttribute('property', name);
    else element.name = name;
    document.head.appendChild(element);
  }
  element.content = content;
}

function updateBreadcrumbSchema(pathname: string, pageName: string) {
  const schemaId = 'dynamic-breadcrumb-schema';
  let scriptElement = document.getElementById(schemaId) as HTMLScriptElement | null;
  if (!scriptElement) {
    scriptElement = document.createElement('script');
    scriptElement.id = schemaId;
    scriptElement.type = 'application/ld+json';
    document.head.appendChild(scriptElement);
  }

  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'FYI Club Home',
      item: 'https://fyiclubvitbpl.web.app/',
    },
  ];

  if (pathname !== '/' && pageName) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: pageName,
      item: `https://fyiclubvitbpl.web.app${pathname}`,
    });
  }

  scriptElement.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  });
}

export function RouteMetadata() {
  const { pathname } = useLocation();
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const page = PAGE_METADATA[normalizedPath] ?? {
      title: 'Page Not Found | FYI Club VIT Bhopal',
      description: 'The requested page could not be found on the FYI Club VIT Bhopal website.',
      keywords: DEFAULT_KEYWORDS,
      breadcrumbName: 'Not Found',
    };
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = page.title;
    setMeta('description', page.description);
    setMeta('keywords', page.keywords || DEFAULT_KEYWORDS);
    setMeta('og:title', page.title, true);
    setMeta('og:description', page.description, true);
    setMeta('og:url', canonicalUrl, true);
    setMeta('twitter:title', page.title);
    setMeta('twitter:description', page.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    if (!PAGE_METADATA[normalizedPath]) setMeta('robots', 'noindex, follow');
    else setMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // Dynamically inject Google-compliant BreadcrumbList Schema
    if (page.breadcrumbName) {
      updateBreadcrumbSchema(normalizedPath, page.breadcrumbName);
    }
  }, [normalizedPath]);

  return null;
}
