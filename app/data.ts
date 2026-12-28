// All copy below is taken verbatim from content.txt, in order.

export const hero = {
  eyebrow: "SAMPLE WORK | CRETOXY",
  tagline: [
    "We turn stream moments into short clips for TikTok, Reels",
    "and Shorts, posted on your own pages.",
  ],
  badgesLabel: "Badges:",
  badges: ["Vertical 9:16", "Hook and captions", "You approve every clip"],
  noteLabel: "Note:",
  note: [
    "Samples made from public content. Not client work.",
    "Source footage belongs to the original creators.",
  ],
};

export const experience = {
  heading: "EXPERIENCE: 3+ years in marketing and startups",
  roles: [
    {
      role: "Lead, Clipper Management, Cretoxy Clipping, GTA 6 Clipping Campaign",
      detail:
        "led clippers, reviewed clips, tracked views, managed reports and performance.",
    },
    {
      role: "Founder and CEO, Cretoxy",
      detail: "coordinate short-form editors across Reels, TikTok and Shorts.",
    },
    {
      role: "Clipper",
      detail:
        "clipped independently on Whop and Vyro; worked in DrDonut's clipping team.",
    },
  ],
  whyPrefix: "Why it matters:",
  why: "I've done the clipping and managed it, so I know what a good clip needs and how to keep editors on track.",
};

export const galleryHeading = "CLIP GALLERY";

export const howWeWork = {
  heading: "HOW WE WORK",
  steps: [
    "Share access",
    "Find moments",
    "Edit",
    "You approve",
    "Post on your pages",
    "Track",
    "Improve",
  ],
  youGetPrefix: "You get:",
  youGet:
    "approved clips with captions, posting support, a simple performance summary.",
  weNeedPrefix: "We need:",
  weNeed: "stream links or VODs, access or approval, quick feedback.",
};

export const offersSection = {
  heading: "OFFERS",
  headingNote: '(each with a "Contact us for pricing" button)',
  cta: "Contact us for pricing",
  email: "callyupz@cretoxy.in",
  items: [
    {
      name: "Starter test",
      detail: "2 clips, full payment upfront, turnaround agreed before you pay.",
    },
    {
      name: "Clipping campaign",
      detail: "base fee plus per-view pay, 50% upfront, at least 2 weeks.",
    },
    {
      name: "Page growth and monthly report",
      detail: "retainer, offered after results.",
    },
  ],
};

export const header = {
  brand: "Cretoxy",
  ctaLabel: "Book a Call",
  ctaHref: "https://calendly.com/callyupz/",
};

export const contact = {
  heading: "CONTACT",
  // `external: true` links open in a new tab; mailto links do not.
  links: [
    { label: "Email us", href: "mailto:connect@cretoxy.in", external: false },
    {
      label: "Email Pritam (CEO)",
      href: "mailto:callyupz@cretoxy.in",
      external: false,
    },
    { label: "Discord", href: "https://discord.cretoxy.cloud", external: true },
    {
      label: "Instagram @cretoxyclipping",
      href: "https://instagram.com/cretoxyclipping",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pritam-mondal-c12/",
      external: true,
    },
    { label: "Book a Call", href: "https://calendly.com/callyupz/", external: true },
  ],
};

// Clip data from clips.txt (file | title | style | length | original creator | editor).
// clips.txt only provides file and title; the remaining fields are left empty
// rather than invented. The gallery hides empty fields and groups by style.

export type Clip = {
  src: string;
  title: string;
  style: string;
  length: string;
  creator: string;
  editor: string;
};

export const clips: Clip[] = [
  {
    src: "/clips/clip1.mp4",
    title: "Trucking Dispatch Training Promo",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip2.mp4",
    title: "Dubai Property Exhibition Invite",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip3.mp4",
    title: "Loan Closure & EMI Advice",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip4.mp4",
    title: "Business Funding & Credit Lines",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip5.mp4",
    title: "Shopify Store Setup Guide",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip6.mp4",
    title: "Most Important Bank in the World",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip7.mp4",
    title: "Hard Work Over Luck Edit",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip8.mp4",
    title: "Luxury Car Flex Comparison",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip9.mp4",
    title: "David Goggins Motivation Clips",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
  {
    src: "/clips/clip10.mp4",
    title: "Content Clipping & Reach Explained",
    style: "",
    length: "",
    creator: "",
    editor: "",
  },
];
