/**
 * All site content lives here: text, links and images for every page.
 *
 * NOTE: the original template's projects, about photo/bio and social links are
 * still in place as placeholders — swap them for Orah's own before publishing.
 */
import type { StaticImageData } from "next/image";

import orahLogo from "@/assets/images/brand/orah-logo.png";

import slide1 from "@/assets/images/hero/slide-1.jpg";
import slide2 from "@/assets/images/hero/slide-2.jpg";
import slide3 from "@/assets/images/hero/slide-3.jpg";
import slide4 from "@/assets/images/hero/slide-4.jpg";
import slide5 from "@/assets/images/hero/slide-5.jpg";

import t01 from "@/assets/images/trail/01.jpg";
import t02 from "@/assets/images/trail/02.jpg";
import t03 from "@/assets/images/trail/03.png";
import t04 from "@/assets/images/trail/04.jpg";
import t05 from "@/assets/images/trail/05.png";
import t06 from "@/assets/images/trail/06.jpg";
import t07 from "@/assets/images/trail/07.jpg";
import t08 from "@/assets/images/trail/08.jpg";
import t09 from "@/assets/images/trail/09.jpg";
import t10 from "@/assets/images/trail/10.jpg";
import t11 from "@/assets/images/trail/11.jpg";
import t12 from "@/assets/images/trail/12.jpg";
import t13 from "@/assets/images/trail/13.jpg";
import t14 from "@/assets/images/trail/14.jpg";
import t15 from "@/assets/images/trail/15.jpg";

import br1 from "@/assets/images/services/branding-1.png";
import br2 from "@/assets/images/services/branding-2.png";
import br3 from "@/assets/images/services/branding-3.png";
import br4 from "@/assets/images/services/branding-4.png";
import ux1 from "@/assets/images/services/uiux-1.png";
import ux2 from "@/assets/images/services/uiux-2.png";
import ux3 from "@/assets/images/services/uiux-3.png";
import ux4 from "@/assets/images/services/uiux-4.png";
import pk1 from "@/assets/images/services/packaging-1.png";
import pk2 from "@/assets/images/services/packaging-2.jpg";
import pk3 from "@/assets/images/services/packaging-3.jpg";
import pk4 from "@/assets/images/services/packaging-4.jpg";
import ed1 from "@/assets/images/services/editions-1.png";
import ed2 from "@/assets/images/services/editions-2.png";
import ed3 from "@/assets/images/services/editions-3.jpg";
import ed4 from "@/assets/images/services/editions-4.png";
import sm1 from "@/assets/images/services/social-1.png";
import sm2 from "@/assets/images/services/social-2.png";
import sm3 from "@/assets/images/services/social-3.png";
import sm4 from "@/assets/images/services/social-4.png";

import hippo from "@/assets/images/projects/hippo.png";
import lotus from "@/assets/images/projects/lotus.png";
import bmc from "@/assets/images/projects/bmc.png";
import securify from "@/assets/images/projects/securify.png";
import jyoti from "@/assets/images/projects/jyoti.png";
import velvetOven from "@/assets/images/projects/velvet-oven.png";
import aeronext from "@/assets/images/projects/aeronext.png";
import nemee from "@/assets/images/projects/nemee.png";

import portrait from "@/assets/images/about/portrait.png";
import sphere from "@/assets/images/footer/sphere.png";

/* ------------------------------------------------------------------ brand */

export const site = {
  name: "Orah",
  tagline: "As intended",
  title: "Orah — As Intended",
  description: "Orah is a design studio working across branding, UI/UX, packaging, editions and social media.",
  logo: orahLogo,
  logoAlt: "Orah — As Intended",
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

/* ------------------------------------------------------------------- home */

export const hero = {
  /** Big wordmark: one line on desktop, two lines (with a slideshow between) on phones. */
  wordmark: ["As", "intended"] as const,
  tagline: "We don’t particularly believe in the obvious",
  slides: [slide1, slide2, slide3, slide4, slide5],
  trail: [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10, t11, t12, t13, t14, t15],
  video: {
    desktop: { webm: "/video/banner.webm", mp4: "/video/banner.mp4" },
    mobile: { webm: "/video/banner-720.webm", mp4: "/video/banner-720.mp4" },
    poster: "/video/banner-poster.jpg",
    label: "Showreel",
  },
};

/** A floating image in the services stage. Boxes are in px on the 1296×869 desktop stage. */
export type ServiceShot = { src: StaticImageData; x: number; y: number; w: number; h: number };
export type ServiceId = "branding" | "uiux" | "packaging" | "editions" | "social";
export type Service = {
  id: ServiceId;
  label: string;
  shots: [ServiceShot, ServiceShot, ServiceShot, ServiceShot];
};

export const services: { defaultIndex: number; items: Service[] } = {
  defaultIndex: 1,
  items: [
    {
      id: "branding",
      label: "Branding",
      shots: [
        { src: br1, x: 660, y: 68, w: 180, h: 124 },
        { src: br2, x: 0, y: 118, w: 220, h: 152 },
        { src: br3, x: 110, y: 371, w: 279, h: 193 },
        { src: br4, x: 1116, y: 225, w: 180, h: 124 },
      ],
    },
    {
      id: "uiux",
      label: "UI/UX",
      shots: [
        { src: ux1, x: 220, y: 68, w: 220, h: 152 },
        { src: ux2, x: 0, y: 366, w: 220, h: 152 },
        { src: ux3, x: 990, y: 238, w: 179, h: 124 },
        { src: ux4, x: 500, y: 602, w: 279, h: 193 },
      ],
    },
    {
      id: "packaging",
      label: "Packaging",
      shots: [
        { src: pk1, x: 709, y: 141, w: 279, h: 193 },
        { src: pk2, x: 0, y: 418, w: 179, h: 124 },
        { src: pk3, x: 416, y: 604, w: 220, h: 152 },
        { src: pk4, x: 1078, y: 258, w: 179, h: 124 },
      ],
    },
    {
      id: "editions",
      label: "Editions",
      shots: [
        { src: ed1, x: 1017, y: 389, w: 279, h: 193 },
        { src: ed2, x: 306, y: 294, w: 179, h: 124 },
        { src: ed3, x: 0, y: 617, w: 220, h: 152 },
        { src: ed4, x: 880, y: 717, w: 220, h: 152 },
      ],
    },
    {
      id: "social",
      label: "Social Media",
      shots: [
        { src: sm1, x: 24, y: 60, w: 279, h: 193 },
        { src: sm2, x: 1090, y: 110, w: 179, h: 124 },
        { src: sm4, x: 20, y: 610, w: 220, h: 152 },
        { src: sm3, x: 1056, y: 600, w: 220, h: 152 },
      ],
    },
  ],
};

/* --------------------------------------------------------------- projects */

/**
 * One full-width 16:9 block on a case-study page. Files live in public/work/<slug>/.
 * - a string is a still image, e.g. "/work/hippo-rebrand/01.jpg"
 * - `video` is a short silent loop (an MP4 made from a GIF) with its first frame as `poster`
 * - `vimeo` is a Vimeo video id, played with controls
 * - `flipbook` is a Heyzine flip-book embed URL
 */
export type GalleryItem =
  | string
  | { video: string; poster: string }
  | { vimeo: string; title: string }
  | { flipbook: string; title: string };

export type Project = {
  slug: string;
  title: string;
  category: ServiceId;
  tags: string[];
  /** Cover image: used on the tiles and as the first case-study image. */
  image: StaticImageData;
  /** Set this to send the tile straight to another site (e.g. the client's Instagram) in a new
   *  tab. Such projects have no case-study page. */
  href?: string;
  /** Short blocks shown beside the title on the case-study page. */
  details?: { heading: string; text: string }[];
  /** Blocks shown after the cover on the case-study page, top to bottom. */
  gallery?: GalleryItem[];
};

export const projects: Project[] = [
  {
    slug: "hippo-rebrand",
    title: "Hippo- Rebrand",
    category: "branding",
    tags: ["Branding", "Motion Design", "Visual Identity"],
    image: hippo,
    details: [
      { heading: "Smart snacking, made fun", text: "An identity designed to make healthy choices feel effortless" },
      { heading: "Branding · Motion design · Visual identity", text: "Created for consistency across motion, digital, and physical formats" },
    ],
    gallery: [
      "/work/hippo-rebrand/01.jpg",
      "/work/hippo-rebrand/02.jpg",
      "/work/hippo-rebrand/03.jpg",
      "/work/hippo-rebrand/04.jpg",
      "/work/hippo-rebrand/05.jpg",
      "/work/hippo-rebrand/06.jpg",
      { video: "/work/hippo-rebrand/07.mp4", poster: "/work/hippo-rebrand/07-poster.jpg" },
      "/work/hippo-rebrand/08.jpg",
      "/work/hippo-rebrand/09.jpg",
      "/work/hippo-rebrand/10.jpg",
      "/work/hippo-rebrand/11.jpg",
      "/work/hippo-rebrand/12.jpg",
      { vimeo: "1160498329", title: "Hippo Bento Box" },
      "/work/hippo-rebrand/14.jpg",
      "/work/hippo-rebrand/15.jpg",
      "/work/hippo-rebrand/16.jpg",
      "/work/hippo-rebrand/17.jpg",
      "/work/hippo-rebrand/18.jpg",
      "/work/hippo-rebrand/19.jpg",
      "/work/hippo-rebrand/20.jpg",
      "/work/hippo-rebrand/21.jpg",
      { video: "/work/hippo-rebrand/22.mp4", poster: "/work/hippo-rebrand/22-poster.jpg" },
      "/work/hippo-rebrand/23.jpg",
      "/work/hippo-rebrand/24.jpg",
      { video: "/work/hippo-rebrand/25.mp4", poster: "/work/hippo-rebrand/25-poster.jpg" },
      "/work/hippo-rebrand/26.jpg",
      { vimeo: "1160500147", title: "Hippo Teaser" },
      "/work/hippo-rebrand/28.jpg",
      "/work/hippo-rebrand/29.jpg",
      { flipbook: "https://heyzine.com/flip-book/e0adf0f383.html", title: "Hippo brand manual" },
    ],
  },
  {
    slug: "lotus-rebrand",
    title: "Lotus- Rebrand",
    category: "branding",
    tags: ["Branding", "Logo", "Visual Identity"],
    image: lotus,
    details: [
      { heading: "Heritage, made future", text: "Reframing Lotus’ philosophy of lightness for the electric age" },
      { heading: "Branding · Logo · Visual identity", text: "Crafted for a future-forward luxury automotive brand" },
    ],
    gallery: [{ flipbook: "https://heyzine.com/flip-book/4f6237f07b.html", title: "Lotus rebrand book" }],
  },
  {
    slug: "bare-minimum-club",
    title: "Bare Minimum Club",
    category: "branding",
    tags: ["Branding", "Mascot Design", "Visual Identity"],
    image: bmc,
    details: [
      { heading: "Designed to do less", text: "A visual system rooted in comfort, calm, and quiet confidence" },
      { heading: "Branding · Mascot design · Visual identity", text: "Designed to feel effortless across apparel, packaging, and everyday touchpoints" },
    ],
    gallery: [{ flipbook: "https://heyzine.com/flip-book/69978f27f6.html", title: "Bare Minimum Club brand book" }],
  },
  {
    slug: "securify",
    title: "Securify",
    category: "uiux",
    tags: ["UI/UX", "Interaction Design", "Research"],
    image: securify,
    details: [
      { heading: "Designing digital security", text: "Where usability meets protection" },
      { heading: "UI/UX design · Interaction design · Research", text: "A secure password manager built for clarity, control, and confidence" },
    ],
    gallery: [
      "/work/securify/01.jpg",
      "/work/securify/02.jpg",
      "/work/securify/03.jpg",
      "/work/securify/04.jpg",
      "/work/securify/05.jpg",
      "/work/securify/06.jpg",
      "/work/securify/07.jpg",
      "/work/securify/08.jpg",
      "/work/securify/09.jpg",
      "/work/securify/10.jpg",
      "/work/securify/11.jpg",
      "/work/securify/12.jpg",
      "/work/securify/13.png",
      "/work/securify/14.jpg",
      "/work/securify/15.jpg",
      "/work/securify/16.jpg",
      "/work/securify/17.jpg",
      "/work/securify/18.png",
      "/work/securify/19.jpg",
      "/work/securify/20.jpg",
      "/work/securify/21.png",
      "/work/securify/22.jpg",
      "/work/securify/23.jpg",
      "/work/securify/24.jpg",
      "/work/securify/25.jpg",
      "/work/securify/26.jpg",
    ],
  },
  {
    slug: "jyoti-global-plast",
    title: "Jyoti Global Plast",
    category: "uiux",
    tags: ["UI/UX", "ERP App", "System Design"],
    image: jyoti,
    details: [
      { heading: "Internal ERP system", text: "A centralized system for inventory, sales, and production" },
      { heading: "App design · UX/UI · System design", text: "Built for everyday operations" },
    ],
    gallery: [
      "/work/jyoti-global-plast/01.jpg",
      "/work/jyoti-global-plast/02.jpg",
      "/work/jyoti-global-plast/03.png",
      "/work/jyoti-global-plast/04.jpg",
      "/work/jyoti-global-plast/05.jpg",
      "/work/jyoti-global-plast/06.jpg",
      "/work/jyoti-global-plast/07.jpg",
      "/work/jyoti-global-plast/08.png",
      { video: "/work/jyoti-global-plast/09.mp4", poster: "/work/jyoti-global-plast/09-poster.jpg" },
      "/work/jyoti-global-plast/10.jpg",
      "/work/jyoti-global-plast/11.jpg",
      "/work/jyoti-global-plast/12.jpg",
      "/work/jyoti-global-plast/13.jpg",
      "/work/jyoti-global-plast/14.jpg",
      "/work/jyoti-global-plast/15.jpg",
      { video: "/work/jyoti-global-plast/16.mp4", poster: "/work/jyoti-global-plast/16-poster.jpg" },
      "/work/jyoti-global-plast/17.png",
      "/work/jyoti-global-plast/18.jpg",
      "/work/jyoti-global-plast/19.jpg",
      "/work/jyoti-global-plast/20.jpg",
      "/work/jyoti-global-plast/21.jpg",
      "/work/jyoti-global-plast/22.jpg",
      "/work/jyoti-global-plast/23.jpg",
      "/work/jyoti-global-plast/24.jpg",
      "/work/jyoti-global-plast/25.jpg",
      "/work/jyoti-global-plast/26.jpg",
      "/work/jyoti-global-plast/27.jpg",
      "/work/jyoti-global-plast/28.jpg",
      "/work/jyoti-global-plast/29.jpg",
      "/work/jyoti-global-plast/30.jpg",
      "/work/jyoti-global-plast/31.jpg",
      "/work/jyoti-global-plast/32.jpg",
      "/work/jyoti-global-plast/33.jpg",
      "/work/jyoti-global-plast/34.jpg",
      "/work/jyoti-global-plast/35.jpg",
      "/work/jyoti-global-plast/36.jpg",
      "/work/jyoti-global-plast/37.jpg",
      "/work/jyoti-global-plast/38.jpg",
      "/work/jyoti-global-plast/39.jpg",
      "/work/jyoti-global-plast/40.jpg",
    ],
  },
  {
    slug: "velvet-oven",
    title: "Velvet Oven",
    category: "social",
    tags: ["Social Media", "Branding", "Content"],
    image: velvetOven,
    href: "https://www.instagram.com/velvet_ovenn/",
  },
  {
    slug: "aeronext",
    title: "Aeronext",
    category: "uiux",
    tags: ["UI/UX", "Branding", "Web"],
    image: aeronext,
    href: "https://www.instagram.com/1aeronext/",
  },
  {
    slug: "nemee",
    title: "Nemee",
    category: "branding",
    tags: ["Branding", "Packaging", "Visual Identity"],
    image: nemee,
    href: "https://www.instagram.com/nemee.beauty/",
  },
];

/** Projects that have their own page under /work/<slug>. */
export const caseStudies = projects.filter((p) => !p.href);
export const getCaseStudy = (slug: string) => caseStudies.find((p) => p.slug === slug);
export const projectHref = (p: Project) => p.href ?? `/work/${p.slug}`;

/* ------------------------------------------------------------------ about */

export const about = {
  image: portrait,
  imageAlt: "Portrait",
  city: "Mumbai",
  tags: ["Intentional over pretty", "Clarity", "Design logic", "Idea untangling", "Thoughtful by default"],
  roleTop: "Creative/",
  roleBottom: "Strategic designer",
  bio: "I’m a Mumbai-based designer who enjoys working through ideas until they start making sense. I care about clarity, consistency, and why something exists, not just how it looks. My work sits at the intersection of creativity and structure. I like designing ideas before they feel finished.",
};

/* ---------------------------------------------------------------- contact */

export const contact = {
  /** Home page call-to-action */
  heading: "Let’s talk design.",
  headingMobile: ["Ready to", "collaborate ?"],
  lines: [
    "Looking to learn, grow, and collaborate through meaningful opportunities.",
    "Open to freelance projects if the fit feels right.",
  ],
  cta: { label: "Contact now", href: "/contact" },

  /** Contact page */
  page: {
    title: ["You’ve reached", "us."],
    introHeading: "Let’s connect & create more together",
    introText:
      "We’re always open to new ideas, collaborations, and creative challenges. Whether you have a full brief or just a spark, let’s start the conversation.",
    /** Where form messages go. Set NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. a Formspree URL) to post
     *  submissions there; otherwise the form opens the visitor's email app addressed to `email`. */
    email: "hello@example.com",
    submitLabel: "Submit",
    success: "Thanks — your message is on its way. We’ll get back to you soon.",
  },
};

/* ----------------------------------------------------------------- footer */

export const footer = {
  image: sphere,
  socials: [
    { icon: "instagram", name: "Instagram", href: "https://www.instagram.com/veinsof_art" },
    { icon: "behance", name: "Behance", href: "https://www.behance.net/sanaashah" },
    { icon: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/sanaa-shah-b93b4127b" },
  ] as const,
  backToTop: "Back to top",
};

/* ------------------------------------------------------------- work page */

export const workPage = {
  title: "Works",
  intro:
    "Each project is designed to not just look good, but to work beautifully; driven by concept and bold visual storytelling.",
};
