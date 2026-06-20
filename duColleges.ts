// Approximate CUET 2024 closing percentile cutoffs for Delhi University (DU) UG admissions.
// These are ILLUSTRATIVE estimates compiled from public reports — not official.
// Percentile is on a 0-100 scale (higher = harder to get in).

export type Category = "General" | "OBC" | "SC" | "ST" | "EWS" | "PwD";
export type Gender = "Any" | "Female";

export interface CutoffRow {
  // closing percentile by category (approximate)
  General: number;
  OBC: number;
  EWS: number;
  SC: number;
  ST: number;
  PwD: number;
}

export interface CollegeCourse {
  course: string;
  cutoff: CutoffRow;
}

export interface College {
  name: string;
  short?: string;
  type: "Co-ed" | "Women";
  tier: 1 | 2 | 3; // 1 = top, 3 = moderate
  courses: CollegeCourse[];
}

// Course catalog (popular UG programs)
export const COURSES = [
  "B.Com (Hons)",
  "B.Com",
  "BA (Hons) Economics",
  "BA (Hons) English",
  "BA (Hons) Political Science",
  "BA (Hons) History",
  "BA (Hons) Psychology",
  "BA (Hons) Hindi",
  "BA Programme",
  "B.Sc (Hons) Mathematics",
  "B.Sc (Hons) Physics",
  "B.Sc (Hons) Chemistry",
  "B.Sc (Hons) Computer Science",
  "B.Sc (Hons) Zoology",
  "B.Sc (Hons) Botany",
  "B.Sc Life Sciences",
  "B.Sc Physical Sciences",
  "BBA (FIA)",
  "BMS",
] as const;

// Helper to build cutoff with a base + category drops
const c = (g: number, ob = 2, ew = 1, sc = 8, st = 12, pwd = 14): CutoffRow => ({
  General: g,
  OBC: Math.max(40, g - ob),
  EWS: Math.max(40, g - ew),
  SC: Math.max(40, g - sc),
  ST: Math.max(40, g - st),
  PwD: Math.max(40, g - pwd),
});

export const COLLEGES: College[] = [
  {
    name: "Shri Ram College of Commerce", short: "SRCC", type: "Co-ed", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(99.5) },
      { course: "BA (Hons) Economics", cutoff: c(99.4) },
    ],
  },
  {
    name: "Hindu College", type: "Co-ed", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(99.0) },
      { course: "BA (Hons) Economics", cutoff: c(99.1) },
      { course: "BA (Hons) English", cutoff: c(98.5) },
      { course: "BA (Hons) Political Science", cutoff: c(98.7) },
      { course: "BA (Hons) History", cutoff: c(97.8) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(98.5) },
      { course: "B.Sc (Hons) Physics", cutoff: c(98.0) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(97.5) },
      { course: "B.Sc (Hons) Zoology", cutoff: c(96.5) },
    ],
  },
  {
    name: "St. Stephen's College", type: "Co-ed", tier: 1,
    courses: [
      { course: "BA (Hons) Economics", cutoff: c(99.2) },
      { course: "BA (Hons) English", cutoff: c(98.8) },
      { course: "BA (Hons) History", cutoff: c(97.8) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(98.6) },
      { course: "B.Sc (Hons) Physics", cutoff: c(98.2) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(97.6) },
    ],
  },
  {
    name: "Lady Shri Ram College for Women", short: "LSR", type: "Women", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(99.2) },
      { course: "BA (Hons) Economics", cutoff: c(99.3) },
      { course: "BA (Hons) English", cutoff: c(98.7) },
      { course: "BA (Hons) Political Science", cutoff: c(98.6) },
      { course: "BA (Hons) Psychology", cutoff: c(99.0) },
      { course: "BA (Hons) History", cutoff: c(97.5) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(98.2) },
    ],
  },
  {
    name: "Miranda House", type: "Women", tier: 1,
    courses: [
      { course: "BA (Hons) Economics", cutoff: c(98.8) },
      { course: "BA (Hons) English", cutoff: c(98.4) },
      { course: "BA (Hons) Political Science", cutoff: c(98.4) },
      { course: "BA (Hons) History", cutoff: c(97.5) },
      { course: "BA (Hons) Psychology", cutoff: c(98.5) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(98.0) },
      { course: "B.Sc (Hons) Physics", cutoff: c(97.5) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(97.2) },
      { course: "B.Sc (Hons) Zoology", cutoff: c(96.8) },
      { course: "B.Sc (Hons) Botany", cutoff: c(95.5) },
    ],
  },
  {
    name: "Hansraj College", type: "Co-ed", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(98.5) },
      { course: "BA (Hons) Economics", cutoff: c(98.6) },
      { course: "BA (Hons) English", cutoff: c(97.8) },
      { course: "BA (Hons) History", cutoff: c(96.8) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(98.0) },
      { course: "B.Sc (Hons) Physics", cutoff: c(97.6) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(97.0) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(98.4) },
      { course: "B.Sc (Hons) Zoology", cutoff: c(96.0) },
    ],
  },
  {
    name: "Kirori Mal College", short: "KMC", type: "Co-ed", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(97.8) },
      { course: "BA (Hons) Economics", cutoff: c(97.6) },
      { course: "BA (Hons) English", cutoff: c(97.0) },
      { course: "BA (Hons) Political Science", cutoff: c(97.2) },
      { course: "BA (Hons) History", cutoff: c(96.0) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(97.2) },
      { course: "B.Sc (Hons) Physics", cutoff: c(96.8) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(96.4) },
    ],
  },
  {
    name: "Ramjas College", type: "Co-ed", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(97.5) },
      { course: "BA (Hons) Economics", cutoff: c(97.4) },
      { course: "BA (Hons) English", cutoff: c(96.8) },
      { course: "BA (Hons) Political Science", cutoff: c(96.8) },
      { course: "BA (Hons) History", cutoff: c(95.8) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(96.8) },
      { course: "B.Sc (Hons) Physics", cutoff: c(96.4) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(96.0) },
    ],
  },
  {
    name: "Sri Venkateswara College", short: "Venky", type: "Co-ed", tier: 1,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(97.6) },
      { course: "BA (Hons) Economics", cutoff: c(97.5) },
      { course: "BA (Hons) English", cutoff: c(96.5) },
      { course: "BA (Hons) Political Science", cutoff: c(96.6) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(96.8) },
      { course: "B.Sc (Hons) Physics", cutoff: c(96.4) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(96.0) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(97.8) },
    ],
  },
  {
    name: "Gargi College", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(96.8) },
      { course: "BA (Hons) Economics", cutoff: c(96.6) },
      { course: "BA (Hons) English", cutoff: c(96.0) },
      { course: "BA (Hons) Political Science", cutoff: c(96.2) },
      { course: "BA (Hons) Psychology", cutoff: c(97.5) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(96.0) },
    ],
  },
  {
    name: "Daulat Ram College", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(96.5) },
      { course: "BA (Hons) Economics", cutoff: c(96.0) },
      { course: "BA (Hons) English", cutoff: c(95.6) },
      { course: "B.Sc (Hons) Zoology", cutoff: c(94.5) },
      { course: "B.Sc (Hons) Botany", cutoff: c(93.8) },
      { course: "B.Sc Life Sciences", cutoff: c(93.0) },
    ],
  },
  {
    name: "Indraprastha College for Women", short: "IP", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(96.4) },
      { course: "BA (Hons) Economics", cutoff: c(96.5) },
      { course: "BA (Hons) English", cutoff: c(95.8) },
      { course: "BA (Hons) Political Science", cutoff: c(96.0) },
      { course: "BA (Hons) Psychology", cutoff: c(97.4) },
      { course: "BA (Hons) History", cutoff: c(94.8) },
    ],
  },
  {
    name: "Jesus and Mary College", short: "JMC", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(96.6) },
      { course: "BA (Hons) Economics", cutoff: c(96.4) },
      { course: "BA (Hons) English", cutoff: c(95.8) },
      { course: "BA (Hons) Political Science", cutoff: c(95.6) },
      { course: "BA (Hons) Psychology", cutoff: c(97.2) },
    ],
  },
  {
    name: "Atma Ram Sanatan Dharma College", short: "ARSD", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(96.8) },
      { course: "BA (Hons) Economics", cutoff: c(96.5) },
      { course: "BA (Hons) English", cutoff: c(95.6) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(96.0) },
      { course: "B.Sc (Hons) Physics", cutoff: c(95.5) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(95.2) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(97.0) },
    ],
  },
  {
    name: "Deshbandhu College", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.5) },
      { course: "BA (Hons) Economics", cutoff: c(94.0) },
      { course: "BA (Hons) English", cutoff: c(93.5) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(93.5) },
      { course: "B.Sc (Hons) Physics", cutoff: c(93.0) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(92.5) },
      { course: "BA Programme", cutoff: c(88.0) },
    ],
  },
  {
    name: "Dyal Singh College", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.8) },
      { course: "BA (Hons) Economics", cutoff: c(94.4) },
      { course: "BA (Hons) English", cutoff: c(93.6) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(93.8) },
      { course: "B.Sc (Hons) Physics", cutoff: c(93.2) },
      { course: "B.Sc (Hons) Chemistry", cutoff: c(92.8) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(95.5) },
    ],
  },
  {
    name: "Maitreyi College", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(95.5) },
      { course: "BA (Hons) Economics", cutoff: c(95.0) },
      { course: "BA (Hons) English", cutoff: c(94.4) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(94.5) },
      { course: "B.Sc (Hons) Zoology", cutoff: c(93.8) },
      { course: "B.Sc (Hons) Botany", cutoff: c(93.0) },
    ],
  },
  {
    name: "Kamala Nehru College", short: "KNC", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(95.8) },
      { course: "BA (Hons) Economics", cutoff: c(95.5) },
      { course: "BA (Hons) English", cutoff: c(94.6) },
      { course: "BA (Hons) Political Science", cutoff: c(94.5) },
      { course: "BA (Hons) Psychology", cutoff: c(96.5) },
    ],
  },
  {
    name: "Shaheed Bhagat Singh College", short: "SBSC", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(95.6) },
      { course: "BA (Hons) Economics", cutoff: c(95.4) },
      { course: "BA (Hons) English", cutoff: c(94.0) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(96.5) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(94.8) },
    ],
  },
  {
    name: "Shaheed Sukhdev College of Business Studies", short: "SSCBS", type: "Co-ed", tier: 1,
    courses: [
      { course: "BBA (FIA)", cutoff: c(99.0) },
      { course: "BMS", cutoff: c(99.2) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(98.0) },
    ],
  },
  {
    name: "Keshav Mahavidyalaya", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.5) },
      { course: "BA (Hons) Economics", cutoff: c(94.0) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(95.8) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(93.6) },
    ],
  },
  {
    name: "Maharaja Agrasen College", type: "Co-ed", tier: 3,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(93.0) },
      { course: "BA (Hons) Economics", cutoff: c(92.5) },
      { course: "BA (Hons) English", cutoff: c(91.5) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(94.0) },
      { course: "BA Programme", cutoff: c(86.0) },
    ],
  },
  {
    name: "PGDAV College", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.6) },
      { course: "BA (Hons) Economics", cutoff: c(94.2) },
      { course: "BA (Hons) English", cutoff: c(93.5) },
      { course: "BA (Hons) History", cutoff: c(92.4) },
    ],
  },
  {
    name: "Bhagini Nivedita College", type: "Women", tier: 3,
    courses: [
      { course: "B.Com", cutoff: c(86.0) },
      { course: "BA Programme", cutoff: c(82.0) },
      { course: "BA (Hons) Hindi", cutoff: c(84.0) },
    ],
  },
  {
    name: "Aditi Mahavidyalaya", type: "Women", tier: 3,
    courses: [
      { course: "B.Com", cutoff: c(85.0) },
      { course: "BA Programme", cutoff: c(80.0) },
      { course: "BA (Hons) Hindi", cutoff: c(82.0) },
    ],
  },
  {
    name: "Bharati College", type: "Women", tier: 3,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(92.0) },
      { course: "BA (Hons) Economics", cutoff: c(91.5) },
      { course: "BA (Hons) English", cutoff: c(90.5) },
      { course: "BA Programme", cutoff: c(84.0) },
    ],
  },
  {
    name: "Lakshmibai College", type: "Women", tier: 3,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(92.5) },
      { course: "BA (Hons) English", cutoff: c(91.0) },
      { course: "BA (Hons) Political Science", cutoff: c(91.5) },
      { course: "B.Sc Life Sciences", cutoff: c(89.0) },
    ],
  },
  {
    name: "Mata Sundri College for Women", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.0) },
      { course: "BA (Hons) Economics", cutoff: c(93.5) },
      { course: "BA (Hons) English", cutoff: c(92.8) },
      { course: "BA (Hons) Political Science", cutoff: c(93.0) },
    ],
  },
  {
    name: "Sri Aurobindo College", type: "Co-ed", tier: 3,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(93.0) },
      { course: "BA (Hons) Economics", cutoff: c(92.5) },
      { course: "BA (Hons) English", cutoff: c(91.0) },
      { course: "B.Sc Physical Sciences", cutoff: c(89.5) },
    ],
  },
  {
    name: "Satyawati College", type: "Co-ed", tier: 3,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(92.5) },
      { course: "BA (Hons) Hindi", cutoff: c(89.0) },
      { course: "BA Programme", cutoff: c(85.0) },
    ],
  },
  {
    name: "Zakir Husain Delhi College", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.2) },
      { course: "BA (Hons) Economics", cutoff: c(93.8) },
      { course: "BA (Hons) English", cutoff: c(93.0) },
      { course: "BA (Hons) History", cutoff: c(92.0) },
    ],
  },
  {
    name: "Ramanujan College", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.0) },
      { course: "BA (Hons) Economics", cutoff: c(93.6) },
      { course: "BA (Hons) English", cutoff: c(92.8) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(92.5) },
      { course: "B.Sc (Hons) Computer Science", cutoff: c(94.8) },
    ],
  },
  {
    name: "Motilal Nehru College", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(93.8) },
      { course: "BA (Hons) Economics", cutoff: c(93.4) },
      { course: "BA (Hons) English", cutoff: c(92.5) },
      { course: "B.Sc (Hons) Mathematics", cutoff: c(92.2) },
    ],
  },
  {
    name: "College of Vocational Studies", short: "CVS", type: "Co-ed", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(94.0) },
      { course: "BA (Hons) Economics", cutoff: c(93.6) },
      { course: "BA (Hons) English", cutoff: c(92.6) },
    ],
  },
  {
    name: "Janki Devi Memorial College", short: "JDMC", type: "Women", tier: 2,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(93.8) },
      { course: "BA (Hons) Economics", cutoff: c(93.4) },
      { course: "BA (Hons) English", cutoff: c(92.6) },
      { course: "BA (Hons) Political Science", cutoff: c(92.8) },
    ],
  },
  {
    name: "Vivekananda College", type: "Women", tier: 3,
    courses: [
      { course: "B.Com (Hons)", cutoff: c(92.0) },
      { course: "BA (Hons) English", cutoff: c(90.5) },
      { course: "BA Programme", cutoff: c(84.0) },
    ],
  },
];
