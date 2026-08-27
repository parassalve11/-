// Photography used on the marketing-facing surfaces (sign-in, upgrade, and the
// settings appearance cards). Unsplash serves these from its own CDN, so every
// consumer must also render a themed gradient fallback: the app has to look
// finished on a slow connection, behind a proxy, or fully offline.
const UNSPLASH_PARAMS = "auto=format&fit=crop&q=70";

function unsplash(id, width = 900) {
  return `https://images.unsplash.com/${id}?${UNSPLASH_PARAMS}&w=${width}`;
}

const AUTH_IMAGES = [
  {
    id: "clinic",
    src: unsplash("photo-1576091160399-112ba8d25d1d", 1200),
    alt: "A clinician reviewing notes with a patient",
    credit: "Unsplash",
    gradient: "linear-gradient(150deg, var(--primary) 0%, var(--chart-3) 100%)",
  },
  {
    id: "lab",
    src: unsplash("photo-1579154204601-01588f351e67", 800),
    alt: "A laboratory technician preparing samples",
    credit: "Unsplash",
    gradient: "linear-gradient(150deg, var(--chart-3) 0%, var(--primary) 100%)",
  },
  {
    id: "wellbeing",
    src: unsplash("photo-1490645935967-10de6ba17061", 800),
    alt: "A colourful bowl of fresh vegetables and grains",
    credit: "Unsplash",
    gradient: "linear-gradient(150deg, var(--accent) 0%, var(--warning) 100%)",
  },
];

const FEATURE_IMAGES = {
  reports: {
    src: unsplash("photo-1554224155-6726b3ff858f", 700),
    alt: "A printed laboratory report on a desk",
    gradient: "linear-gradient(150deg, var(--primary) 0%, var(--chart-3) 100%)",
  },
  assistant: {
    src: unsplash("photo-1516534775068-ba3e7458af70", 700),
    alt: "Someone reading health guidance on a phone",
    gradient: "linear-gradient(150deg, var(--chart-3) 0%, var(--accent) 100%)",
  },
  nutrition: {
    src: unsplash("photo-1512621776951-a57141f2eefd", 700),
    alt: "A fresh salad bowl",
    gradient: "linear-gradient(150deg, var(--accent) 0%, var(--success) 100%)",
  },
  movement: {
    src: unsplash("photo-1518611012118-696072aa579a", 700),
    alt: "A person walking outdoors at sunrise",
    gradient: "linear-gradient(150deg, var(--success) 0%, var(--chart-3) 100%)",
  },
  lab: {
    src: unsplash("photo-1581093588401-fbb62a02f120", 700),
    alt: "Laboratory equipment in a diagnostics centre",
    gradient: "linear-gradient(150deg, var(--primary) 0%, var(--foreground) 100%)",
  },
};

export { AUTH_IMAGES, FEATURE_IMAGES, unsplash };
