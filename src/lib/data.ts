export const NAV_LINKS = [
  { href: "/product", label: "Product" },
  { href: "/solutions", label: "Solutions" },
  { href: "/security", label: "Security" },
  { href: "/how-it-works", label: "How it works" },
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

export const HERO_PHASES = ["SCANNING", "DETECTED", "ZONE BREACH", "RULE MATCH", "INCIDENT", "LOGGED"];

// Which two tile indices in FEEDS are shown as "RULE" (hot) at a given point in
// the rotation — makes the SEE grid read as continuously live rather than a
// fixed static snapshot.
export const SEE_RULE_SCENES: number[][] = [
  [3, 5],
  [1, 6],
  [0, 4],
  [2, 7],
];

export const CLOSE_STEPS = [
  { phase: "SCANNING", badge: "8 CAMERAS · MONITORING", hot: false, boxAOn: false, boxBOn: false },
  { phase: "DETECTED", badge: "1 RULE TRIGGERED", hot: true, boxAOn: true, boxBOn: false },
  { phase: "ALERTED", badge: "ALERT → OPERATOR", hot: true, boxAOn: true, boxBOn: true },
  { phase: "RESOLVED", badge: "INCIDENT RESOLVED · 41s", hot: false, boxAOn: true, boxBOn: false },
] as const;

export const PRODUCT_PREVIEW_STEPS: { tag: string; line: string; hot?: boolean }[] = [
  { tag: "DETECT", line: "PERSON · TRACK 014 · 0.94 CONFIDENCE" },
  { tag: "RULE", line: "R-114 RESTRICTED-02 · CONDITION MATCHED", hot: true },
  { tag: "ALERT", line: "INC-2481 OPENED · SEVERITY HIGH", hot: true },
  { tag: "ATTEND", line: "SEAT-GRID · 46 / 48 PRESENT" },
  { tag: "ASSISTANT", line: "\"alert me if the bay is blocked after 8pm\" → RULE DRAFTED" },
];

// ─────────────────────────── /product ───────────────────────────

export type FeatureCard = { title: string; desc: string };

export const DETECTION_FEATURES: FeatureCard[] = [
  { title: "Object detection", desc: "People, vehicles, bags, knives, scissors and 80+ general object classes, on every stream, continuously." },
  { title: "Person tracking", desc: "Stable tracking IDs as people move through a camera's field of view — dwell-time, path and sequence analysis." },
  { title: "Action recognition", desc: "Walking, running, falling, fighting, sitting, standing, mopping, sweeping, cleaning, wiping — read from body-pose, not just appearance." },
  { title: "ANPR", desc: "Automatic number-plate recognition at gates and entrances, tuned for Indian plate formats, with a watchlist." },
  { title: "Face recognition", desc: "Optional enrollment via webcam or photo upload, live identity badges, an Unknown Faces review tab and a full recognition audit log." },
  { title: "Anomaly detection", desc: "General-purpose motion and static-object analysis that flags unusual activity even without a matching rule." },
];

export const RULE_TYPES: { type: string; catches: string }[] = [
  { type: "Action detected", catches: "A specific behaviour — fighting, falling, running — anywhere in frame" },
  { type: "Zone entry / exit", catches: "Someone entering or leaving a defined area" },
  { type: "Duration in zone", catches: "Someone staying in an area too long — loitering" },
  { type: "Duration of action", catches: "A behaviour sustained too long, e.g. idle standing near machinery" },
  { type: "Scheduled presence", catches: "Someone present when they shouldn't be — after-hours, curfew" },
  { type: "Crowd count", catches: "Too many people gathered in a scene" },
  { type: "Inactivity", catches: "No movement at all — a possible camera fault or empty post" },
  { type: "Object detected", catches: "A specific object — weapon, bag — above a confidence level" },
  { type: "Object removed", catches: "A static object that was present suddenly gone — theft-relevant" },
  { type: "Zone sequence", catches: "Zones that must (or must not) be visited in a specific order" },
  { type: "Tripwire crossing", catches: "Directional line-crossing at a gate or doorway" },
  { type: "Mandatory vacate", catches: "An area that must be empty by a deadline, with escalating severity" },
  { type: "Required action by deadline", catches: "A scheduled task — cleaning, a patrol — that must occur in a time window" },
  { type: "Plate detected / gate mode", catches: "A vehicle plate crossing a gate tripwire — automatic entry/exit logging" },
];

export const ALERT_FEATURES: FeatureCard[] = [
  { title: "Severity-coded alerts", desc: "Critical / high / medium / low, pushed instantly with camera, tracked person ID and the rule that fired." },
  { title: "AI double-check", desc: "Before high-severity alerts reach a human, a vision model can independently confirm or reject them from the actual frame." },
  { title: "Incident workflow", desc: "New → acknowledged → resolved, with SLA/overdue tracking and escalation for anything left unhandled." },
  { title: "Evidence export", desc: "A court/HR-ready PDF or Excel package — event details, frame crops, recognition results, SHA-256 hash of every file." },
];

export const ATTENDANCE_FEATURES: FeatureCard[] = [
  { title: "Seat-grid attendance", desc: "Draw one reference seat, set rows/columns/spacing — the system auto-generates the full seating layout." },
  { title: "Live Assembly Session", desc: "A dedicated real-time mode for large, formal halls — legislative or institutional seating — refreshing every 10 seconds." },
  { title: "Podium / speech tracking", desc: "Draw an optional podium zone and the system tracks how long each recognised member spends there per session." },
  { title: "Seat-mismatch detection", desc: "Flags when a recognised member is seen in a seat that doesn't match their roster-assigned seat." },
  { title: "Scheduled roll-calls", desc: "Attendance taken automatically at configured times and days — no manual trigger needed." },
  { title: "Session reporting", desc: "Member-wise and party-wise participation, with hourly/daily report breakdowns." },
];

export const ASSISTANT_FEATURES: FeatureCard[] = [
  { title: "Explain this alert", desc: "A plain-language explanation of why a given alert fired — no log-diving required." },
  { title: "Natural-language rules", desc: "Type a sentence and the local assistant returns a structured, fully editable rule." },
  { title: "Shift reports", desc: "An automatic natural-language summary of everything that happened during a shift or time window." },
  { title: "Discover workspace", desc: "AI-suggested zones from movement heatmaps, AI-suggested rules from observed patterns, and forward-looking risk predictions." },
  { title: "Knowledge graph", desc: "A background relationship graph linking people, vehicles, zones and events — isolated alerts become connected patterns." },
  { title: "Runs locally", desc: "The assistant runs on a locally-hosted model. If it isn't running, detection, rules and alerts are unaffected." },
];

export const SCREENS: { route: string; label: string }[] = [
  { route: "/", label: "Live View" },
  { route: "/cameras", label: "Cameras" },
  { route: "/multi-view", label: "Multi-View" },
  { route: "/action-monitoring", label: "AI Monitoring" },
  { route: "/events", label: "Events" },
  { route: "/incidents", label: "Incidents" },
  { route: "/compliance", label: "Compliance" },
  { route: "/investigation", label: "Investigation" },
  { route: "/shift-review", label: "Shift Review" },
  { route: "/calibration", label: "Calibration" },
  { route: "/rules", label: "Rules" },
  { route: "/zones", label: "Zones" },
  { route: "/attendance", label: "Attendance" },
  { route: "/assembly-session", label: "Assembly Session" },
  { route: "/vehicle-log", label: "Vehicle Log" },
  { route: "/anpr", label: "ANPR" },
  { route: "/faces", label: "Faces" },
  { route: "/discover", label: "Discover" },
  { route: "/ai-search", label: "AI Search" },
  { route: "/semantic-audit", label: "Semantic Audit" },
  { route: "/recordings", label: "Recordings" },
  { route: "/ops-overview", label: "Ops Overview" },
  { route: "/settings", label: "Settings" },
];

// ─────────────────────────── /solutions ───────────────────────────

export type Industry = {
  key: string;
  icon: string;
  title: string;
  summary: string;
  capabilities: string[];
  scenario: string;
};

export const INDUSTRIES: Industry[] = [
  {
    key: "residential",
    icon: "🏢",
    title: "Residential & gated communities",
    summary: "Gate logs, visitor tracking and common-area security without a large guard force.",
    capabilities: [
      "Automatic gate vehicle log — every car in and out, by plate, no manual register",
      "Plate watchlist for overstaying deliveries or banned visitors",
      "Unknown-person alerts in lobbies, stairwells and restricted blocks",
      "After-hours common-area alerts across parking and shared spaces",
      "Optional resident/staff face enrollment to distinguish visitors",
    ],
    scenario:
      "A visitor's car enters after 11 p.m. and isn't on the resident list. The system logs the plate, raises a medium alert to the security desk, and the entry appears in the next morning's compliance report.",
  },
  {
    key: "schools",
    icon: "🎓",
    title: "Schools, colleges & campuses",
    summary: "Attendance automation, exam integrity and campus safety in one system.",
    capabilities: [
      "Violence and person-down detection in corridors, playgrounds and hostels",
      "Automatic classroom and assembly attendance through seat-grid presence",
      "Staffing checks — e.g. no teacher detected for 5+ minutes",
      "Soft, non-disruptive exam-integrity alerts for phone use or repeated head-turning",
      "A ready-made Assembly Hall profile for large, formal seating — institutional or legislative-style",
    ],
    scenario:
      "During a scheduled exam, a student is seen checking a phone repeatedly. A soft alert is logged for the invigilator to review discreetly, without interrupting the exam.",
  },
  {
    key: "factory",
    icon: "🏭",
    title: "Factories, warehouses & manufacturing",
    summary: "Worker-safety compliance and audit trails on the lines you already film.",
    capabilities: [
      "Worker-safety alerts for falls, fighting and idling too long",
      "Restricted-zone breaches near machinery, and weapon/blade object alerts",
      "Dock and exit tripwire monitoring for unauthorised after-hours movement",
      "Cleaning and maintenance compliance — verifies scheduled tasks actually happened",
    ],
    scenario:
      "A worker stands motionless near a restricted machine zone for over ten minutes. The system raises a medium alert so a supervisor can check on them — fatigue, injury or unsafe idling.",
  },
  {
    key: "hostel",
    icon: "🏨",
    title: "Hostels, PGs & shared housing",
    summary: "Curfew enforcement and common-area safety without a night patrol.",
    capabilities: [
      "Curfew enforcement through after-hours presence and mandatory vacate times, with a grace period",
      "Fighting and person-down detection in corridors and common rooms",
      "Late-night crowd-size alerts in shared spaces",
      "Corridor cleaning compliance checks",
    ],
    scenario:
      "Residents remain in the common room past the configured 10 p.m. vacate time. A high alert fires after the grace period and escalates to critical if it's still unresolved ten minutes later.",
  },
  {
    key: "retail",
    icon: "🛍️",
    title: "Retail, malls & shops",
    summary: "Loitering, theft and crowd-control signals across the floor.",
    capabilities: [
      "Loitering detection in aisles and store areas",
      "Staff-only zone breach alerts for unauthorised customer access",
      "Crowd-surge detection at entrances",
      "Theft-relevant object-removed alerts — a display item vanishing with no matching sale",
      "After-hours access monitoring",
    ],
    scenario:
      "A display item that's been on the shelf all day disappears with no matching sale nearby. Staff get an alert to review the footage immediately, instead of finding the loss during a stock count days later.",
  },
  {
    key: "corporate",
    icon: "🏢",
    title: "Corporate offices & co-working",
    summary: "Reception coverage and attendance without a headcount problem.",
    capabilities: [
      "Falls, fighting and after-hours activity alerts",
      "Reception and desk staffing checks that flag an unmanned front desk",
      "Attendance tracking for open-seating or assigned-desk layouts",
      "Camera-health and inactivity alerts to catch a blocked or offline camera early",
    ],
    scenario:
      "The reception desk is unmanned for more than three minutes during business hours. A medium alert notifies the office manager.",
  },
  {
    key: "gate",
    icon: "🚧",
    title: "Gates, parking & perimeter",
    summary: "Vehicle logging and perimeter enforcement at the edge of the site.",
    capabilities: [
      "ANPR-based automatic vehicle entry and exit logging with a plate watchlist",
      "Directional tripwire crossing detection for wrong-way or unauthorised movement",
      "Mandatory-vacate rules for restricted areas, with an escalating-severity deadline",
      "Unusual object alerts for unattended items in parking areas",
    ],
    scenario:
      "A flagged watchlist vehicle crosses the entry tripwire. The system correlates the plate read with the crossing and raises a critical alert to the gate guard — before the vehicle has even fully entered.",
  },
];

export const GENERALIZES_TO: FeatureCard[] = [
  { title: "Healthcare corridors & wards", desc: "Fall detection and restricted-zone access, using the same rules built for schools and hostels." },
  { title: "Banks & financial branches", desc: "After-hours access alerts, vault/cash-counter breach detection and staffing checks." },
  { title: "Construction sites", desc: "Restricted-zone-near-hazard alerts, after-hours access and crew-presence checks." },
  { title: "Public halls & event venues", desc: "Crowd-count thresholds and entry/exit tripwires for large-gathering management." },
];

// ─────────────────────────── /security ───────────────────────────

export const ACCESS_CONTROLS: FeatureCard[] = [
  { title: "Role-based access", desc: "Three roles — admin, operator, auditor. Deleting biometric data, manual overrides, threshold changes, retention purges and user management are admin-only." },
  { title: "Read-side RBAC", desc: "Audit-trail reads — face audit log, config audit log — are restricted to admin and auditor roles. An operator can't browse the security audit trail even read-only." },
  { title: "Multi-factor authentication", desc: "Self-service TOTP — scan a QR code, confirm a 6-digit code. Login then requires the second factor; disabling requires the account password again." },
  { title: "Session hardening", desc: "Changing a user's role, deleting a user, or resetting their password immediately destroys that user's live sessions server-side, instead of waiting out a stale cookie." },
];

export const ENCRYPTION_CONTROLS: FeatureCard[] = [
  { title: "Biometric encryption at rest", desc: "Enrolled face embeddings are encrypted with AES-256-GCM when a key is configured — zero-downtime, existing data is re-encrypted on next save." },
  { title: "MFA secrets encrypted", desc: "TOTP secrets are encrypted at rest with AES-256-GCM when configured; falls back to a logged warning, never a silent gap." },
  { title: "Biometric consent tracking", desc: "Enrollment records whether consent was obtained, when, and under what policy — missing consent is flagged visibly in the face gallery." },
];

export const AUDIT_CONTROLS: FeatureCard[] = [
  { title: "General audit trail", desc: "A persisted, queryable log of API writes — who did what, to what, from what IP, and whether it succeeded. Retained ~7 years by default." },
  { title: "Reads are logged too", desc: "Reading or exporting the audit log is itself audit-logged — access, not just modification, has to be traceable." },
  { title: "Evidence export, chain of custody", desc: "A court/HR-ready PDF or Excel package for any event or incident, with a SHA-256 hash of every file plus a certification statement." },
  { title: "Vision audit trail", desc: "A permanent log of every AI-verified decision — confirmed, rejected, uncertain — for transparency and tuning." },
];

export const RETENTION_CONTROLS: FeatureCard[] = [
  { title: "Configurable retention", desc: "Retention windows set per data class, with scheduled automatic purging for storage management and privacy compliance." },
  { title: "Disk-space visibility", desc: "Live filesystem free-space reporting with a configurable low-disk-space warning — default alert below 10% free." },
  { title: "SOC2 self-assessment", desc: "A live dashboard reporting encryption status, retention windows, RBAC enforcement, audit-log volume and consent coverage — rolling up to a Ready / Partial verdict." },
];

export const SECURITY_PREVIEW_STEPS: { label: string; detail: string; status: "PASS" | "CHECKING" }[] = [
  { label: "RBAC", detail: "3 roles enforced · read-side restrictions active", status: "PASS" },
  { label: "MFA", detail: "TOTP required for 12 / 12 admin accounts", status: "PASS" },
  { label: "ENCRYPTION", detail: "AES-256-GCM · biometric store + MFA secrets", status: "PASS" },
  { label: "AUDIT TRAIL", detail: "reads + writes logged · 7-year retention", status: "PASS" },
  { label: "SELF-ASSESSMENT", detail: "compiling SOC2 readiness report…", status: "CHECKING" },
];

// ─────────────────────────── /how-it-works ───────────────────────────

export const AUDIT_LOG_LINES: { actor: string; action: string; hot?: boolean }[] = [
  { actor: "operator.d.okonkwo", action: "VIEWED incident INC-2481" },
  { actor: "admin.r.sharma", action: "UPDATED rule R-114 threshold" },
  { actor: "auditor.k.iyer", action: "EXPORTED evidence package EV-0092", hot: true },
  { actor: "system", action: "PURGED recordings older than retention window" },
  { actor: "operator.d.okonkwo", action: "ACKNOWLEDGED alert A-5521" },
  { actor: "admin.r.sharma", action: "RE-ENCRYPTED biometric store — key rotation", hot: true },
  { actor: "auditor.k.iyer", action: "READ face audit log — 40 records" },
  { actor: "system", action: "FAILED LOGIN blocked after 5 attempts", hot: true },
];

export const HOW_STEPS: { n: string; title: string; desc: string }[] = [
  { n: "01", title: "Connect your cameras", desc: "By RTSP URL, ONVIF auto-discovery, or a local video file." },
  { n: "02", title: "The AI watches continuously", desc: "Detects people and vehicles, tracks each individual, classifies their actions, and reads plates at gates." },
  { n: "03", title: "Zones and rules run in the background", desc: "Apply a pre-built industry template in one click, write fully custom rules, or describe one in a plain-English sentence." },
  { n: "04", title: "When something matters, it alerts instantly", desc: "Colour-coded by severity, shown live on screen, and optionally opened as a trackable incident." },
  { n: "05", title: "High-stakes alerts get double-checked", desc: "A vision model can independently confirm the alert from the actual frame before it reaches a human." },
  { n: "06", title: "Everything is logged, searchable and reportable", desc: "Natural-language search, compliance dashboards, shift reports and investigation tools." },
  { n: "07", title: "The system improves over time", desc: "Using operator feedback and background pattern analysis — every tuning suggestion needs a human's explicit approval before it changes live behaviour." },
];

export const FLOW_STEPS: { n: string; label: string }[] = [
  { n: "01", label: "FRAME IN" },
  { n: "02", label: "DETECT & TRACK" },
  { n: "03", label: "ZONE / RULE" },
  { n: "04", label: "ALERT" },
  { n: "05", label: "AI CHECK" },
  { n: "06", label: "LOGGED" },
];

export const MATURITY_NOTE =
  "Actively developed, strongest today for a focused pilot on a single site with a handful of cameras and rules tuned by an operator. Cross-camera correlation across sites, multi-site scale, and outbound SMS / email / Slack notification integrations are actively maturing.";
