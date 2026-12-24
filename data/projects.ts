export const SITE_CONFIG = {
  name: "Caleb Joshua Uchechukwu",
  shortName: "Caleb Joshua",
  seoTitle: "Caleb Joshua Uchechukwu | Designer & Videographer",
  role: "Graphics Designer, Brand Identity Designer & Videographer",
  location: "Port Harcourt, Nigeria",
  experienceYears: 4,
  agencyNote: "Founder of The CJ Brand",
  email: "info.calebjoshua@gmail.com",
  whatsappNumber: "2349081088377",
  whatsappDisplay: "+234 908 108 8377",
  whatsappUrl: "whatsapp://send?phone=2349081088377&text=Hi, I saw your portfolio and I'd like to work with you.",
  phoneNumber: "+2349113613774",
  phoneDisplay: "+234 911 361 3774",
  phoneUrl: "tel:+2349113613774",
  // REPLACE: swap this file if you update your moving hero portrait GIF
  heroMotionGif: "/projects/hero-motion.gif",
};

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
  category: string;
  hasRedDot?: boolean;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "client-nails-by-immah",
    name: "Nails by Immah",
    logo: "/projects/logo-nails-by-immah.svg",
    category: "Beauty",
  },
  {
    id: "client-creators-lounge",
    name: "Creators Lounge",
    logo: "/projects/logo-creators-lounge.svg",
    category: "Media & Podcast",
  },
  {
    id: "client-status-health",
    name: "Status Health",
    logo: "/projects/logo-status-health.svg",
    category: "Health Tech",
  },
  {
    id: "client-battle-dome",
    name: "Battle Dome",
    logo: "/projects/logo-battle-dome.svg",
    category: "Gaming",
  },
  {
    id: "client-smartsnap",
    name: "Smartsnap",
    logo: "/projects/logo-smartsnap.svg",
    category: "Photography",
  },
  {
    id: "client-scent-aura",
    name: "Scent Aura",
    logo: "/projects/logo-scent-aura.svg",
    category: "Fragrance",
  },
  {
    id: "client-olas-attire",
    name: "Ola's Attire",
    logo: "/projects/logo-olas-attire.svg",
    category: "Fashion",
  },
  {
    id: "client-energy-curves",
    name: "Energy Curves Technologies",
    logo: "/projects/logo-energy-curves.svg",
    category: "Technology",
  },
  {
    id: "client-shop-with-kiki",
    name: "Shop with Kiki",
    logo: "/projects/logo-shop-with-kiki.svg",
    category: "Retail",
    hasRedDot: true,
  },
  {
    id: "client-campus-code-fest",
    name: "Campus Code Fest",
    logo: "/projects/logo-campus-code-fest.svg",
    category: "Tech Event",
  },
];

export interface LogoWork {
  id: string;
  title: string;
  sector: string;
  year: string;
  tool: string;
  image: string;
  note: string;
}

export const SELECTED_LOGOS: LogoWork[] = [
  {
    id: "logo-1",
    title: "Status Health",
    sector: "Health Tech",
    year: "2026",
    tool: "CorelDRAW",
    image: "/projects/logo-status-health.svg",
    note: "Four interlocking fragments forming a negative-space cross inside a single circle.",
  },
  {
    id: "logo-2",
    title: "Nails by Immah",
    sector: "Beauty & Luxury",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-nails-by-immah.svg",
    note: "Custom polish brush stem transitioning directly into a fluid IM monogram.",
  },
  {
    id: "logo-3",
    title: "Creators Lounge",
    sector: "Podcast & Media",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-creators-lounge.svg",
    note: "Speech bubble, microphone, letter C, and soundwave combined into one tight mark.",
  },
  {
    id: "logo-4",
    title: "Battle Dome",
    sector: "Gaming Arena",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-battle-dome.svg",
    note: "Heavy competitive wordmark built for tournament banners and esports screens.",
  },
  {
    id: "logo-5",
    title: "Smartsnap",
    sector: "Photography Studio",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-smartsnap.svg",
    note: "Crisp studio identity anchored around speed, framing, and modern portraiture.",
  },
  {
    id: "logo-6",
    title: "Scent Aura",
    sector: "Fragrance",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-scent-aura.svg",
    note: "Minimal luxury mark tailored for bottle labels, boxes, and social storefronts.",
  },
  {
    id: "logo-7",
    title: "Ola's Attire",
    sector: "Fashion House",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-olas-attire.svg",
    note: "Structured retail monogram designed to hold cleanly on woven tags and packaging.",
  },
  {
    id: "logo-8",
    title: "Energy Curves Technologies",
    sector: "Energy & Tech",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-energy-curves.svg",
    note: "Technical geometric symbol balancing precision engineering with clean legibility.",
  },
  {
    id: "logo-9",
    title: "Shop with Kiki",
    sector: "Retail Commerce",
    year: "2025",
    tool: "CorelDRAW",
    image: "/projects/logo-shop-with-kiki.svg",
    note: "Sharp K monogram punctuated by a single red dot for instant shelf recall.",
  },
];

export type FlyerCategory =
  | "All"
  | "Events"
  | "Commercial"
  | "Education"
  | "Music & Media";

export interface FlyerWork {
  id: string;
  title: string;
  client: string;
  category: Exclude<FlyerCategory, "All">;
  tool: string;
  image: string;
}

export const FLYER_CATEGORIES: FlyerCategory[] = [
  "All",
  "Commercial",
  "Events",
  "Music & Media",
  "Education",
];

export const SELECTED_FLYERS: FlyerWork[] = [
  {
    id: "flyer-01",
    title: "Professional Makeup Masterclass",
    client: "Icols Glam Studios",
    category: "Education",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-01.jpg",
  },
  {
    id: "flyer-02",
    title: "Service Packages & Booking",
    client: "Icols Glam",
    category: "Commercial",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-02.jpg",
  },
  {
    id: "flyer-03",
    title: "Mini Militia Gaming Tournament",
    client: "Battle Dome",
    category: "Events",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-03.jpg",
  },
  {
    id: "flyer-04",
    title: "The Humor Room Comedy Night",
    client: "Manila Media & PHLens Studios",
    category: "Events",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-04.jpg",
  },
  {
    id: "flyer-05",
    title: "Unusual Podcast Artwork",
    client: "Unusual Podcast",
    category: "Music & Media",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-05.jpg",
  },
  {
    id: "flyer-06",
    title: "Online Editing Class",
    client: "The CJ Brand",
    category: "Education",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-06.jpg",
  },
  {
    id: "flyer-07",
    title: "Traditional Marriage Invitation",
    client: "Medu 2026",
    category: "Events",
    tool: "CorelDRAW & Photoshop",
    image: "/projects/flyer-07.jpg",
  },
  {
    id: "flyer-08",
    title: "Music Anticipatory Teaser",
    client: "Favour Chidi",
    category: "Music & Media",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-08.jpg",
  },
  {
    id: "flyer-09",
    title: "Music Release Publicity",
    client: "Favour Chidi",
    category: "Music & Media",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-09.jpg",
  },
  {
    id: "flyer-10",
    title: "Online Elocution & Speech Classes",
    client: "Eloqnation Academy",
    category: "Education",
    tool: "CorelDRAW",
    image: "/projects/flyer-10.jpg",
  },
  {
    id: "flyer-11",
    title: "All White Glow Fest",
    client: "Oghara Events",
    category: "Events",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-11.jpg",
  },
  {
    id: "flyer-12",
    title: "Studio Relaunch Campaign",
    client: "Smartsnaps",
    category: "Commercial",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-12.jpg",
  },
  {
    id: "flyer-13",
    title: "Photography Rate Card",
    client: "Smartsnaps",
    category: "Commercial",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-13.jpg",
  },
  {
    id: "flyer-14",
    title: "Portrait Session Promo",
    client: "Smartsnaps",
    category: "Commercial",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-14.jpg",
  },
  {
    id: "flyer-15",
    title: "One Year Anniversary Discount",
    client: "Smartsnaps",
    category: "Commercial",
    tool: "Adobe Photoshop",
    image: "/projects/flyer-15.jpg",
  },
];

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  sector: string;
  year: string;
  role: string;
  tools: string[];
  summary: string;
  challenge: string;
  direction: string;
  typography: string;
  palette: { name: string; hex: string }[];
  images: { src: string; caption: string }[];
}

export const BRAND_CASE_STUDIES: CaseStudy[] = [
  {
    id: "status-health",
    index: "01",
    client: "Status Health",
    sector: "Digital Health Infrastructure",
    year: "2026",
    role: "Brand Identity Design & Visual System",
    tools: ["CorelDRAW", "Adobe Photoshop"],
    summary:
      "A portable, offline-ready health identity system connecting patients, clinics, insurers, and emergency responders across Nigeria.",
    challenge:
      "Health records sit scattered across hospitals, HMOs, and paper files. Status Health needed a visual system that reads as trustworthy, calm, and unmistakably medical without looking stiff or outdated.",
    direction:
      "Built the primary mark from four inward-pointing fragments representing fragmented records locking together around a negative-space cross. Paired it with Plus Jakarta Sans for clean UI legibility across smartphones and SMS-ready web flows.",
    typography: "Plus Jakarta Sans",
    palette: [
      { name: "Signal Ink", hex: "#111110" },
      { name: "Clinical White", hex: "#FFFFFF" },
      { name: "Trust Slate", hex: "#2D3748" },
    ],
    images: [
      {
        src: "/projects/case-status-health-1.jpg",
        caption: "Brand cover and identity introduction",
      },
      {
        src: "/projects/case-status-health-2.jpg",
        caption: "Logo construction and negative-space cross rationale",
      },
      {
        src: "/projects/case-status-health-3.jpg",
        caption: "Typography specification using Plus Jakarta Sans",
      },
      {
        src: "/projects/case-status-health-4.jpg",
        caption: "Digital product and web interface application",
      },
    ],
  },
  {
    id: "nails-by-immah",
    index: "02",
    client: "Nails by Immah",
    sector: "Modern Beauty & Nail Artistry",
    year: "2025",
    role: "Brand Identity Design & Art Direction",
    tools: ["CorelDRAW", "Adobe Photoshop"],
    summary:
      "An expressive luxury nail identity built around the gesture of a single polish brushstroke.",
    challenge:
      "The beauty space is crowded with generic script logos. Immah needed a refined, memorable signature that felt artistic and confident on packaging, appointment cards, and social content.",
    direction:
      "Turned the upright polish cap and brush into the letter I, letting the flowing stroke form M and complete the wordmark. Grounded the pastel Pink Potion and Chalk Dust palette with deep Dark Cocoa for crisp contrast.",
    typography: "Humanst521 BT / Lucida Bright",
    palette: [
      { name: "Chalk Dust", hex: "#FFFF99" },
      { name: "Pink Potion", hex: "#FF99CC" },
      { name: "Dark Cocoa", hex: "#33261E" },
    ],
    images: [
      {
        src: "/projects/case-nails-1.jpg",
        caption: "Primary brand cover and visual tone",
      },
      {
        src: "/projects/case-nails-2.jpg",
        caption: "Brushstroke lettermark and wordmark breakdown",
      },
      {
        src: "/projects/case-nails-3.jpg",
        caption: "Core color palette across cosmetics packaging",
      },
      {
        src: "/projects/case-nails-4.jpg",
        caption: "Brand system applied in real-world mockups",
      },
    ],
  },
  {
    id: "creators-lounge",
    index: "03",
    client: "Creators Lounge",
    sector: "African Creator Podcast & Media Hub",
    year: "2025",
    role: "Brand Identity Design & Broadcast System",
    tools: ["CorelDRAW", "Adobe Photoshop"],
    summary:
      "A punchy, broadcast-ready visual system for a podcast documenting African creative entrepreneurs.",
    challenge:
      "The brand needed an emblem that immediately signals conversation, studio energy, and modern culture while staying razor sharp at tiny podcast-cover and avatar sizes.",
    direction:
      "Merged a speech bubble, studio microphone, letter C, and soundwave into one geometric icon. Paired deep Creative Blue with electric Vision Green and Fira Sans for unmistakable screen presence.",
    typography: "Fira Sans",
    palette: [
      { name: "Creative Blue", hex: "#000066" },
      { name: "Vision Green", hex: "#00FF00" },
    ],
    images: [
      {
        src: "/projects/case-creators-1.jpg",
        caption: "Identity cover and primary mark lockup",
      },
      {
        src: "/projects/case-creators-2.jpg",
        caption: "Speech bubble, microphone, and C soundwave rationale",
      },
      {
        src: "/projects/case-creators-3.jpg",
        caption: "Studio hardware and Creative Blue / Vision Green palette",
      },
      {
        src: "/projects/case-creators-4.jpg",
        caption: "Digital broadcast and web platform mockup",
      },
    ],
  },
];

export interface VideoWork {
  id: string;
  title: string;
  platform: "TikTok" | "Instagram";
  handle: string;
  url: string;
  thumbnail: string;
  toolCredit: string;
  category: string;
}

export const VIDEOGRAPHY_WORKS: VideoWork[] = [
  {
    id: "video-1",
    title: "Happy Sunday GRWM",
    platform: "TikTok",
    handle: "@cj.the.icon",
    url: "https://www.tiktok.com/@cj.the.icon/video/7627784335600471318",
    thumbnail: "/projects/video-1.jpg",
    toolCredit: "Edited with CapCut",
    category: "Transition Edit",
  },
  {
    id: "video-2",
    title: "We Plead the Blood",
    platform: "Instagram",
    handle: "@sotombeals",
    url: "https://www.instagram.com/p/DgEtwQ9IWyo/",
    thumbnail: "/projects/video-2.jpg",
    toolCredit: "Edited with CapCut",
    category: "Spoken Word Reel",
  },
  {
    id: "video-3",
    title: "Casanova (Cover)",
    platform: "TikTok",
    handle: "@legitbosszofficial",
    url: "https://www.tiktok.com/@legitbosszofficial/video/7628753578387344660",
    thumbnail: "/projects/video-3.jpg",
    toolCredit: "Edited with CapCut",
    category: "Client Delivery",
  },
  {
    id: "video-4",
    title: "Hi Big Feelings Cut",
    platform: "TikTok",
    handle: "@cj.the.icon",
    url: "https://www.tiktok.com/@cj.the.icon/video/7619720123061964054",
    thumbnail: "/projects/video-4.jpg",
    toolCredit: "Edited with CapCut",
    category: "Motion & Pacing",
  },
  {
    id: "video-5",
    title: "Young and Purposeful Outreach",
    platform: "Instagram",
    handle: "@giftymichaels",
    url: "https://www.instagram.com/reel/DfP5lrHIeex/?utm_source=ig_web_copy_link",
    thumbnail: "/projects/video-5.jpg",
    toolCredit: "Edited with CapCut",
    category: "Event Recap Reel",
  },
];

export interface DeskItem {
  id: string;
  label: string;
  kind: "graphic" | "identity" | "video";
  image: string;
  meta: string;
  url?: string;
  initialX: number;
  initialY: number;
  rotate: number;
  width: number;
}

export const INTERACTIVE_DESK_ITEMS: DeskItem[] = [
  {
    id: "desk-1",
    label: "Status Health Identity",
    kind: "identity",
    image: "/projects/case-status-health-1.jpg",
    meta: "Brand System",
    initialX: 4,
    initialY: 6,
    rotate: -4,
    width: 220,
  },
  {
    id: "desk-2",
    label: "Nails by Immah",
    kind: "identity",
    image: "/projects/case-nails-4.jpg",
    meta: "Case Study",
    initialX: 25,
    initialY: 16,
    rotate: 3,
    width: 210,
  },
  {
    id: "desk-3",
    label: "Happy Sunday GRWM (TikTok)",
    kind: "video",
    image: "/projects/video-1.jpg",
    meta: "CapCut Edit",
    url: "https://www.tiktok.com/@cj.the.icon/video/7627784335600471318",
    initialX: 52,
    initialY: 5,
    rotate: -2,
    width: 200,
  },
  {
    id: "desk-4",
    label: "The Humor Room",
    kind: "graphic",
    image: "/projects/flyer-04.jpg",
    meta: "Event Poster",
    initialX: 74,
    initialY: 14,
    rotate: 4,
    width: 210,
  },
  {
    id: "desk-5",
    label: "Creators Lounge",
    kind: "identity",
    image: "/projects/case-creators-4.jpg",
    meta: "Podcast Brand",
    initialX: 12,
    initialY: 48,
    rotate: 2.5,
    width: 230,
  },
  {
    id: "desk-6",
    label: "Smartsnaps Relaunch",
    kind: "graphic",
    image: "/projects/flyer-12.jpg",
    meta: "Campaign Flyer",
    initialX: 40,
    initialY: 44,
    rotate: -3,
    width: 205,
  },
  {
    id: "desk-7",
    label: "Young & Purposeful (IG)",
    kind: "video",
    image: "/projects/video-5.jpg",
    meta: "CapCut Edit",
    url: "https://www.instagram.com/reel/DfP5lrHIeex/?utm_source=ig_web_copy_link",
    initialX: 66,
    initialY: 47,
    rotate: 3.5,
    width: 215,
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  tagline: string;
  description: string;
  tools: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Graphics Design",
    tagline: "When the flyer needs to stop the scroll in half a second.",
    description:
      "Campaign posters, event flyers, social media systems, rate cards, and launch visuals engineered with clean hierarchy and sharp contrast.",
    tools: "CorelDRAW, Adobe Photoshop",
    deliverables: [
      "Campaign & Event Flyers",
      "Social Media Graphics",
      "Rate Cards & Invitations",
      "Print-Ready Artwork",
    ],
  },
  {
    index: "02",
    title: "Brand Identity",
    tagline: "When 'we just need a logo' turns into a full identity system.",
    description:
      "End-to-end visual identities anchored in concept and built to hold up everywhere, from phone avatars and woven tags to billboards and web apps.",
    tools: "CorelDRAW, Adobe Photoshop",
    deliverables: [
      "Primary & Secondary Marks",
      "Typography & Color Systems",
      "Logo Rationale & Guidelines",
      "Real-World Mockups",
    ],
  },
  {
    index: "03",
    title: "Videography & Video Editing",
    tagline: "Tight cuts, clean pacing, zero dead air.",
    description:
      "Short-form reels, promotional edits, creator content, and event recaps paced to hold attention from the first frame to the last call to action.",
    tools: "CapCut",
    deliverables: [
      "TikTok & Instagram Reels",
      "Brand Promo Edits",
      "Sound Design & Pacing",
      "Creator Content Cuts",
    ],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We pin down the goal, audience, references, and deadline. No vague briefs, no guesswork.",
  },
  {
    step: "02",
    title: "Design / Edit",
    description:
      "Concepts take shape in CorelDRAW, Photoshop, or CapCut with focused visual direction and clean structure.",
  },
  {
    step: "03",
    title: "Review",
    description:
      "You inspect the work, send sharp feedback, and we tighten every detail that matters.",
  },
  {
    step: "04",
    title: "Delivery",
    description:
      "Final print, digital, and social-ready files handed over on time and ready to publish immediately.",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    // REPLACE: add real client quote from Status Health
    quote:
      "CJ!!! These designs are so good!. I've gone through them, and I'm genuinely impressed. I love the creativity and through that went into the work. You've done such a lovely job!",
    author: "Ifeychukwu",
    role: "Project Manager",
    company: "Status Health",
  },
  {
    id: "testimonial-2",
    // REPLACE: add real client quote from Nails by Immah
    quote:
      "This is beautiful CJ, I see the vision already for real. When I want fully rebrand by February I will tag you on all socials",
    author: "Immah",
    role: "CEO",
    company: "Nails by Immah",
  },
  {
    id: "testimonial-3",
    // REPLACE: add real client quote from Creators Lounge or Smartsnaps
    quote:
      "Bro you are too good!!! I love the execution, production, and the editing. Even the extra stress you had to go through for directing, You're Awesome!",
    author: "Humble Smart",
    role: "CEO",
    company: "Smartsnaps",
  },
];
