export const NAV_LINKS = [
  { href: "#see", label: "Detection" },
  { href: "#act", label: "Workflow" },
  { href: "#trust", label: "Deployment" },
  { href: "#investigate", label: "Investigation" },
] as const;

export const THREE_QUESTIONS = [
  {
    n: "01",
    q: "What is happening?",
    d: "People, vehicles and behaviours detected and tracked frame by frame, on every stream you connect.",
  },
  {
    n: "02",
    q: "Does it matter?",
    d: "Zones, schedules and rules decide which detections are events and which are ordinary Tuesday afternoon.",
  },
  {
    n: "03",
    q: "What happens next?",
    d: "Alert, verification, incident, owner, escalation, audit trail — the part that turns footage into a response.",
  },
] as const;

export type Feed = {
  id: string;
  name: string;
  state: "OK" | "RULE";
  label: string;
  bx: string;
  by: string;
  bw: string;
  bh: string;
  zone: boolean;
};

export const FEEDS: Feed[] = [
  { id: "CAM-01", name: "VEHICLE GATE", state: "OK", label: "VEHICLE · 4412", bx: "18%", by: "38%", bw: "30%", bh: "34%", zone: true },
  { id: "CAM-02", name: "MAIN CORRIDOR", state: "OK", label: "PERSON · 118", bx: "46%", by: "30%", bw: "14%", bh: "46%", zone: false },
  { id: "CAM-03", name: "REAR GARDEN", state: "OK", label: "PERSON · 007", bx: "24%", by: "32%", bw: "13%", bh: "44%", zone: true },
  { id: "CAM-04", name: "LOADING BAY N", state: "RULE", label: "PERSON · 014", bx: "55%", by: "28%", bw: "14%", bh: "48%", zone: true },
  { id: "CAM-05", name: "STORES", state: "OK", label: "PERSON · 051", bx: "62%", by: "34%", bw: "12%", bh: "42%", zone: false },
  { id: "CAM-06", name: "PRESS FLOOR", state: "RULE", label: "DWELL · 032", bx: "32%", by: "30%", bw: "15%", bh: "46%", zone: true },
  { id: "CAM-07", name: "PERIMETER W", state: "OK", label: "PERSON · 076", bx: "12%", by: "36%", bw: "12%", bh: "40%", zone: false },
  { id: "CAM-08", name: "DESPATCH", state: "OK", label: "FORKLIFT · 209", bx: "40%", by: "40%", bw: "26%", bh: "32%", zone: true },
];

export const SEE_STATS = [
  { v: "8", k: "CAMERAS ONLINE" },
  { v: "14", k: "TRACKS ACTIVE" },
  { v: "23", k: "RULES EVALUATING" },
  { v: "2", k: "RULES TRIGGERED" },
] as const;

export type RulePreset = {
  tag: string;
  q: string;
  id: string;
  title: string;
  fields: { k: string; v: string; hot?: boolean }[];
};

export const PRESETS: RulePreset[] = [
  {
    tag: "RECEPTION COVER",
    q: "Alert if nobody is at the reception desk for 5 minutes.",
    id: "R-118",
    title: "Reception desk unattended",
    fields: [
      { k: "CONDITION", v: "ABSENCE OF PERSON" },
      { k: "ZONE", v: "RECEPTION-01" },
      { k: "DURATION", v: "300s" },
      { k: "SEVERITY", v: "MEDIUM", hot: true },
      { k: "ACTION", v: "ALERT + INCIDENT" },
      { k: "CAMERAS", v: "CAM-01, CAM-02" },
    ],
  },
  {
    tag: "LOADING BAY",
    q: "Tell me when a vehicle blocks the loading bay after 8pm.",
    id: "R-121",
    title: "Loading bay obstructed after hours",
    fields: [
      { k: "CONDITION", v: "VEHICLE DWELL" },
      { k: "ZONE", v: "BAY-NORTH" },
      { k: "SCHEDULE", v: "20:00 – 06:00" },
      { k: "SEVERITY", v: "HIGH", hot: true },
      { k: "ACTION", v: "ALERT + ESCALATE" },
      { k: "CAMERAS", v: "CAM-04" },
    ],
  },
  {
    tag: "PPE",
    q: "Flag anyone entering the press floor without a helmet.",
    id: "R-124",
    title: "Helmet required — press floor",
    fields: [
      { k: "CONDITION", v: "PPE MISSING (HELMET)" },
      { k: "ZONE", v: "PRESS-FLOOR" },
      { k: "DURATION", v: "IMMEDIATE" },
      { k: "SEVERITY", v: "HIGH", hot: true },
      { k: "ACTION", v: "ALERT + INCIDENT" },
      { k: "CAMERAS", v: "CAM-07, CAM-08" },
    ],
  },
  {
    tag: "PERIMETER",
    q: "Notify me if someone climbs the perimeter fence at any hour.",
    id: "R-126",
    title: "Perimeter fence climb",
    fields: [
      { k: "CONDITION", v: "BEHAVIOUR — CLIMBING" },
      { k: "ZONE", v: "PERIMETER-WEST" },
      { k: "DURATION", v: "IMMEDIATE" },
      { k: "SEVERITY", v: "HIGH", hot: true },
      { k: "ACTION", v: "ALERT + ESCALATE" },
      { k: "CAMERAS", v: "CAM-11" },
    ],
  },
];

export const CHAIN: { t: string; title: string; sub: string; hot?: boolean }[] = [
  { t: "11:42:04", title: "Camera event", sub: "Person detected in Restricted-02" },
  { t: "11:42:07", title: "Alert", sub: "Rule R-114 triggered, severity HIGH", hot: true },
  { t: "11:42:09", title: "AI verification", sub: "Second pass confirms classification", hot: true },
  { t: "11:42:11", title: "Incident", sub: "INC-2481 opened with evidence clip", hot: true },
  { t: "11:42:26", title: "Assigned", sub: "D. Okonkwo, Shift B" },
  { t: "11:58:40", title: "Resolved", sub: "Contractor verified, note attached" },
];

export const TRAIL: { t: string; e: string; s: string; hot?: boolean }[] = [
  { t: "11:42:07", e: "Rule R-114 triggered on CAM-04", s: "ALERT RAISED", hot: true },
  { t: "11:42:09", e: "Verification pass — person, 0.94", s: "CONFIRMED" },
  { t: "11:42:11", e: "Incident INC-2481 created", s: "OPEN", hot: true },
  { t: "11:42:26", e: "Assigned to D. Okonkwo", s: "ASSIGNED" },
  { t: "11:49:02", e: "Operator note + evidence clip attached", s: "IN REVIEW" },
  { t: "11:58:40", e: "Closed — authorised contractor", s: "RESOLVED" },
];

export const META = [
  { k: "SEVERITY", v: "HIGH" },
  { k: "RULE", v: "R-114" },
  { k: "CAMERA", v: "CAM-04" },
  { k: "TIME TO ASSIGN", v: "19s" },
  { k: "TIME TO CLOSE", v: "16m 33s" },
] as const;

export const ARCH = [
  { step: "STEP 01", title: "Your cameras", desc: "Existing IP cameras and NVRs, unchanged. No new hardware on the wall.", tags: ["RTSP", "ONVIF", "H.264"] },
  { step: "STEP 02", title: "Local network", desc: "Streams never leave your LAN. Inference runs on the machine you own.", tags: ["LAN ONLY", "NO EGRESS BY DEFAULT"] },
  { step: "STEP 03", title: "SurveillanceAI", desc: "Detection, rules, alerts, incidents, investigation and reports in one service.", tags: ["LOCAL AI", "RULES", "INCIDENTS", "REPORTS"] },
] as const;

export const CONTROLS = [
  { k: "DEPLOYMENT", v: "Self-hosted, on your hardware" },
  { k: "PROCESSING", v: "Local inference, no cloud dependency" },
  { k: "ACCESS", v: "Role-based access control" },
  { k: "AUTHENTICATION", v: "Multi-factor authentication" },
  { k: "ENCRYPTION", v: "AES-256-GCM at rest" },
  { k: "RETENTION", v: "Configurable per data class" },
  { k: "AUDITING", v: "Full audit trail on every action" },
  { k: "EVIDENCE", v: "SHA-256 integrity hashing" },
] as const;

export type Operation = {
  key: string;
  cam: string;
  box: string;
  badge: string;
  headline: string;
  stamp: string;
  kicker: string;
  body: string;
  rows: { k: string; v: string; hot?: boolean }[];
};

export const OPERATIONS: Operation[] = [
  {
    key: "Factory",
    cam: "CAM-07 · PRESS FLOOR",
    box: "PERSON · TRACK 032",
    badge: "MEDIUM ALERT · RULE R-091",
    headline: "Standing 10+ minutes in press exclusion zone",
    stamp: "11:42:09 · ZONE PRESS-A",
    kicker: "INDUSTRIAL SAFETY",
    body: "Dwell time, exclusion zones and PPE checks on the lines you already film. Rules run per zone, per shift.",
    rows: [
      { k: "ACTIVE RULES", v: "14" },
      { k: "ZONES", v: "9" },
      { k: "DWELL THRESHOLD", v: "600s" },
      { k: "OPEN INCIDENTS", v: "2", hot: true },
    ],
  },
  {
    key: "School",
    cam: "CAM-02 · MAIN CORRIDOR",
    box: "PERSON · TRACK 118",
    badge: "ATTENDANCE · PERIOD 3",
    headline: "46 / 48 present — 2 unaccounted",
    stamp: "09:05:00 · BUILDING B",
    kicker: "CAMPUS OPERATIONS",
    body: "Face-based attendance at entry points, plus corridor behaviour rules during class time. Rosters stay local.",
    rows: [
      { k: "ENROLLED FACES", v: "48" },
      { k: "PRESENT", v: "46" },
      { k: "FLAGGED", v: "2", hot: true },
      { k: "RETENTION", v: "30 DAYS" },
    ],
  },
  {
    key: "Residential",
    cam: "CAM-03 · REAR GARDEN",
    box: "PERSON · TRACK 007",
    badge: "HIGH · RULE R-044",
    headline: "Unknown person in garden after 23:00",
    stamp: "23:41:52 · ZONE GARDEN",
    kicker: "RESIDENTIAL & SMALL SITE",
    body: "Known-face allowlists, night-hours schedules and loitering rules on a handful of cameras and a single small box.",
    rows: [
      { k: "CAMERAS", v: "4" },
      { k: "KNOWN FACES", v: "11" },
      { k: "SCHEDULE", v: "23:00 – 06:00" },
      { k: "ALERT", v: "PUSH + INCIDENT", hot: true },
    ],
  },
  {
    key: "Gate",
    cam: "CAM-01 · VEHICLE GATE",
    box: "VEHICLE · PLATE READ",
    badge: "WATCHLIST MATCH · ANPR",
    headline: "KA-04-HB-8812 — entry denied",
    stamp: "07:18:33 · GATE NORTH",
    kicker: "ACCESS & VEHICLE LOG",
    body: "Plate recognition at the gate builds a searchable vehicle log, with watchlists for the ones that matter.",
    rows: [
      { k: "READS TODAY", v: "212" },
      { k: "WATCHLIST HITS", v: "1", hot: true },
      { k: "AVG READ TIME", v: "0.4s" },
      { k: "LOG RETENTION", v: "90 DAYS" },
    ],
  },
];

export const MORE_ENVIRONMENTS = [
  "HOSTELS & PGs",
  "RETAIL & MALLS",
  "CORPORATE OFFICES",
  "HEALTHCARE CORRIDORS",
  "CONSTRUCTION SITES",
  "PUBLIC HALLS & VENUES",
  "ASSEMBLY / LEGISLATIVE HALLS",
] as const;

export const SEARCH_QUERY = "Show me the person running near the north entrance yesterday";

export const RESULT_COUNT_LABEL = "3 MATCHES · 18 AUG · CAM-04, CAM-07, CAM-11";

export const RESULTS = [
  { title: "Running — north entrance approach", meta: "CAM-07 · 18 AUG 21:14:02 · TRACK 076", conf: "0.93" },
  { title: "Running — perimeter path west", meta: "CAM-11 · 18 AUG 21:14:38 · TRACK 076", conf: "0.88" },
  { title: "Person — loading bay north", meta: "CAM-04 · 18 AUG 21:15:07 · TRACK 076", conf: "0.81" },
] as const;

export const INV_STEPS: { t: string; e: string; hot?: boolean }[] = [
  { t: "18 AUG 21:14", e: "Track 076 first seen at north entrance", hot: true },
  { t: "18 AUG 21:15", e: "3 clips attached as evidence, hashed on write" },
  { t: "19 AUG 08:02", e: "Linked to incident INC-2455" },
  { t: "19 AUG 09:20", e: "Report exported for site manager" },
];

export const DEPLOY_STEPS = [
  { n: "01", title: "Existing IP cameras", sub: "Whatever is already mounted and streaming." },
  { n: "02", title: "RTSP / ONVIF", sub: "Standard protocols, no proprietary bridge." },
  { n: "03", title: "Laptop or small server", sub: "One machine on the local network is enough to start." },
  { n: "04", title: "SurveillanceAI", sub: "Detection, rules, incidents and search on top." },
] as const;

export const TIER = [
  { k: "CAMERAS", v: "4" },
  { k: "ENROLLED FACES", v: "50" },
  { k: "RETENTION", v: "30 DAYS" },
  { k: "LICENCE FILE", v: "NONE" },
] as const;

export const HERO_LOG_SOURCE = [
  { t: "11:42:04", txt: "PERSON DETECTED — TRACK 014", at: 1, hot: false },
  { t: "11:42:06", txt: "RESTRICTED ZONE — HIGH", at: 2, hot: true },
  { t: "11:42:07", txt: "RULE TRIGGERED — R-114", at: 3, hot: true },
  { t: "11:42:08", txt: "INCIDENT CREATED — INC-2481", at: 4, hot: true },
] as const;

export const STRIP_CAMS = ["CAM-01", "CAM-02", "CAM-03", "CAM-04", "CAM-05", "CAM-06", "CAM-07", "CAM-08"];

export const BOX_LEFT_STEPS = ["22%", "27%", "39%", "49%", "55%", "58%"];
