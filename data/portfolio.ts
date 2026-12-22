/**
 * ALL SITE CONTENT LIVES HERE.
 *
 * - An empty value ("" or []) means "nothing to show". The site hides that part
 *   until you fill it in.
 * - Files (photo, resume, screenshots) go in the /public folder. Refer to them
 *   with a leading slash, e.g. "/resume.pdf" or "/projects/songzy-1.png".
 */

export type ProjectCategory = "AI" | "Flutter" | "Full-stack";

export type ArchitectureStage = {
  title: string;
  /** Boxes inside this stage. */
  nodes: string[];
  /** One line on what happens here. Shown while the stage is active. */
  detail: string;
  /** A gate stops the animated request until the visitor presses the button. */
  gate?: { action: string; waiting: string };
};

export type Screenshot = { src: string; caption: string; alt: string; width: number; height: number };

/** App screens are all cropped to the same size. The first three also form the project cover. */
const screen = (file: string, caption: string, alt: string): Screenshot => ({ src: `/projects/${file}.webp`, caption, alt, width: 720, height: 1448 });

/** Desktop screens from the web app, at their real size. Shown in a browser frame. */
const web = (file: string, caption: string, alt: string, width = 1440, height = 900): Screenshot => ({ src: `/projects/${file}.webp`, caption, alt, width, height });

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  categories: ProjectCategory[];
  workProject: boolean;
  /** Which animated cover to draw. */
  cover: "receptionist" | "songzy" | "pulse" | "job24";
  stack: string[];
  problem: string;
  role: string;
  architecture: ArchitectureStage[];
  features: { title: string; text: string }[];
  concepts: { title: string; text: string }[];
  results: { value: string; label: string }[];
  screenshots: Screenshot[];
  github: string;
  /** Live site or store listing. */
  demo: string;
};

export const profile = {
  name: "Akshat Tripathi",
  roles: ["Agentic AI Developer", "Flutter Developer"],
  tagline:
    "I ship mobile apps that thousands of people use at work. Now I'm building the agents that act on their behalf.",
  location: "Kanpur, India",
  email: "akshattripathi630664@gmail.com",
  /** Set to "" to hide your number everywhere on the site. */
  phone: "+91-6306649909",
  linkedin: "https://linkedin.com/in/akshattripathi11",
  github: "https://github.com/Akshat01-akt",
  /** To update it, replace the file in /public. */
  resumeUrl: "/Akshat_Tripathi_Resume.pdf",
  /** Portrait, 4:5. To change it, replace the file in /public. */
  photoUrl: "/photo.webp",
  /** e.g. "Open to agentic AI roles". Leave "" to show nothing. */
  availability: "",
  summary:
    "Agentic AI Developer and Flutter Developer with 1+ year of experience in Flutter mobile and cross-platform app development. Building AI-powered applications and LLM agents with Python, FastAPI and REST APIs.",
};

/** Used for the sitemap, canonical links and social previews. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * While this is empty, the contact form opens the visitor's email app with the message filled in.
 * To send straight from the page, create a form at formspree.io and replace everything after "=" with the ID in quotes, e.g. "xyzabcde".
 */
export const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";

/** The intro shown once per browser tab. */
export const splash = {
  enabled: true,
  /** How long it stays before the site appears. Visitors can skip it. */
  seconds: 3.2,
};

export const about = {
  headline: "From apps people tap to agents that act",
  story: [
    "I started in mobile. As a Flutter developer I've worked on apps with real stakes: an HR platform where 10,000+ people record their working day, and a job portal used by 5,000+ job seekers. That work taught me to care about slow networks, clear states and what happens when something fails.",
    "Then I got curious about software that can decide what to do next. I'm now learning agentic AI and moving into the field by building: tool calling, retrieval, guardrails, and the unglamorous checks that keep an agent from doing the wrong thing.",
    "The two fit together well. An agent is only useful when someone can trust it and reach it, and making software people trust on a small screen is what I already do.",
  ],
  /** Text between ** marks is highlighted. */
  role: {
    lead: "I'm a passionate **Flutter Developer and Agentic AI Developer** with **1+ year of experience** building modern mobile applications and intelligent AI-powered solutions.",
    paragraphs: [
      "I specialize in developing **cross-platform applications using Flutter**, integrating **REST APIs, Firebase, and Supabase**, while leveraging **Python and modern AI frameworks** to build intelligent agents and automation-driven systems.",
      "I enjoy transforming ideas into **practical, scalable products**, from intuitive user interfaces to AI-powered applications that solve real-world problems. Having built multiple applications and AI agents, I continuously explore emerging technologies, refine my development skills, and focus on writing **clean, efficient, and maintainable code**.",
    ],
    quote: "I believe great development is not just about writing code, but about **building solutions that make a meaningful difference.**",
    glance: [
      { title: "Mobile", text: "One Flutter codebase for Android and iOS", tags: ["Flutter", "Dart", "REST APIs", "Firebase", "Supabase"] },
      { title: "Agentic AI", text: "Agents that use tools and ask before acting", tags: ["Python", "FastAPI", "LangChain", "RAG"] },
      { title: "Proof", text: "10,000+ users on Process Pulse, 5,000+ job seekers on Job24, 600+ tests on AI Receptionist", tags: [] as string[] },
    ],
  },
  interests: [] as string[],
};

export const fields = [
  {
    id: "agentic",
    title: "Agentic AI Development",
    status: "Where I'm heading",
    pitch: "Software that works out the next step, and knows when to ask first.",
    body: "An agent reads a request, picks a tool, checks the result and carries on. I build the parts around the model that make this safe: scoped tools, grounded answers, and a person confirming anything that matters.",
    points: ["Tool and function calling", "Answers grounded in retrieval", "Guardrails and human confirmation", "FastAPI backends with real tests"],
  },
  {
    id: "flutter",
    title: "Flutter / Cross-platform Development",
    status: "Where my experience is",
    pitch: "One codebase, two platforms, and an app that feels native on both.",
    body: "I've shipped Flutter apps for Android and iOS that thousands of people use, with face-detection attendance, location tracking, push notifications, deep links and over a hundred API endpoints behind them.",
    points: ["Android and iOS from one codebase", "State with GetX and Riverpod", "REST, push and deep links", "Reusable feature modules"],
  },
] as const;

export const stats = [
  { value: 1, suffix: "+", label: "year building Flutter apps", source: "" },
  { value: 10000, suffix: "+", label: "users served", source: "Process Pulse" },
  { value: 5000, suffix: "+", label: "active job seekers", source: "Job24" },
  { value: 100, suffix: "+", label: "REST endpoints integrated", source: "Process Pulse" },
  { value: 99.9, suffix: "%", label: "uptime sustained", source: "Process Pulse" },
  { value: 600, suffix: "+", label: "automated tests", source: "AI Receptionist" },
];

/**
 * Each skill has an animated demo, matched by name in
 * src/components/skills/demos. Descriptions say what the technology does.
 */
export const skillGroups = [
  {
    id: "agentic",
    title: "Agentic AI",
    blurb: "Giving a model tools, limits and a goal.",
    skills: [
      { name: "LLM Agents", text: "Think, act, look at the result, repeat until the goal is met." },
      { name: "Tool/Function Calling", text: "The model picks a function and fills in its arguments." },
      { name: "RAG", text: "Fetch the relevant passages first, then answer from them." },
      { name: "Prompt Engineering", text: "Tighter instructions turn scattered output into a steady result." },
      { name: "Guardrails", text: "Unsafe requests stop at the gate. Safe ones pass." },
      { name: "Voice Agents", text: "Speech becomes text, the agent replies, text becomes speech." },
      { name: "LangChain", text: "Prompts, models and parsers snapped together into a chain." },
    ],
  },
  {
    id: "ml",
    title: "AI / ML",
    blurb: "What happens inside and around the model.",
    skills: [
      { name: "Transformers", text: "Every word weighs its attention to every other word." },
      { name: "Embeddings", text: "Text becomes points in space. Similar meanings sit together." },
      { name: "Vector Search", text: "A query lands in that space and finds its nearest neighbours." },
      { name: "LLM Evals", text: "Run the same cases every time and see what passes." },
      { name: "Context Engineering", text: "A limited window, filled with only what matters." },
      { name: "Hallucination Mitigation", text: "Claims with no source get caught and removed." },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "The services behind the screen.",
    skills: [
      { name: "FastAPI", text: "Async Python that keeps serving while other requests wait." },
      { name: "REST APIs", text: "A request goes out, a status and a body come back." },
      { name: "WebSockets", text: "One open connection, with messages flowing both ways." },
      { name: "SQLAlchemy", text: "Python objects on one side, table rows on the other." },
      { name: "Alembic", text: "Database changes as versioned steps you can move through." },
    ],
  },
  {
    id: "data",
    title: "Data",
    blurb: "Where state lives, and how fast it comes back.",
    skills: [
      { name: "PostgreSQL", text: "Row locks make two writers take turns, so nothing collides." },
      { name: "Redis", text: "In-memory sorted sets keep a leaderboard ranked live." },
      { name: "MongoDB", text: "Flexible documents, each with its own shape." },
      { name: "MySQL", text: "Tables joined on a shared key." },
      { name: "Supabase", text: "Postgres that pushes each change out to clients." },
      { name: "Firestore", text: "Edit on one device and the others update." },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    blurb: "From my machine to someone's phone.",
    skills: [
      { name: "Docker", text: "Layers stacked into an image that runs the same anywhere." },
      { name: "Git", text: "Branch off, commit, merge back." },
      { name: "AWS (EC2, S3)", text: "Servers that compute and buckets that store." },
      { name: "Railway", text: "Push the code, watch it build, and it's live." },
      { name: "Postman", text: "Send requests to an API and check every response." },
      { name: "Android Studio", text: "Build and profile the app on an Android device." },
      { name: "Xcode", text: "Build, sign and archive the app for iOS." },
    ],
  },
  {
    id: "languages",
    title: "Languages & UI",
    blurb: "What it's all written in.",
    skills: [
      { name: "Python", text: "Indentation is structure. Loops read like sentences." },
      { name: "Dart", text: "Async streams deliver values as they arrive." },
      { name: "JavaScript", text: "An event loop picks up one callback at a time." },
      { name: "HTML", text: "Nested elements that give a page its meaning." },
      { name: "CSS", text: "The same boxes, laid out any way you like." },
      { name: "Flutter", text: "A tree of widgets, painted as one screen." },
    ],
  },
];

export const techMarquee = [
  "Flutter", "Dart", "Python", "FastAPI", "LangChain", "PostgreSQL", "Redis", "MongoDB", "MySQL", "Supabase", "Firestore",
  "Docker", "Git", "AWS", "Railway", "Postman", "Android Studio", "Xcode", "SQLAlchemy", "JavaScript", "HTML", "CSS",
];

export const projects: Project[] = [
  {
    slug: "ai-receptionist",
    name: "AI Receptionist",
    kind: "Multi-tenant SaaS",
    summary: "An LLM agent that answers patient questions and books clinic visits, and never writes anything without a clear yes.",
    categories: ["AI"],
    workProject: false,
    cover: "receptionist",
    stack: ["FastAPI", "PostgreSQL", "Redis", "Flutter", "LLM Tool Calling"],
    problem: "Clinics need patients answered and visits booked, but a language model left alone can guess an answer, double-book a slot or act without asking. This agent is built so it can't do any of those quietly.",
    role: "I built the agent and its backend tools in FastAPI, the PostgreSQL booking logic, the searchable clinic knowledge base, and the Flutter side with voice and push notifications. 600+ automated tests cover the backend, including the booking flow.",
    architecture: [
      { title: "User", nodes: ["Flutter app", "Voice"], detail: "A patient types or speaks. Speech is handled on the device." },
      { title: "API", nodes: ["FastAPI"], detail: "The server adds the clinic and tenant IDs here. The model never sees them." },
      { title: "Agent", nodes: ["LLM agent"], detail: "The model decides which tool the request needs." },
      { title: "Tools", nodes: ["Booking", "Knowledge base"], detail: "Answers come from the clinic's own knowledge base. Bookings are prepared, not saved." },
      {
        title: "Confirmation",
        nodes: ["Human check"],
        detail: "Nothing is written until the user says yes.",
        gate: { action: "Confirm booking", waiting: "Waiting for you" },
      },
      { title: "Data", nodes: ["PostgreSQL", "Redis"], detail: "Row locks and unique constraints stop two people taking the same slot." },
    ],
    features: [
      { title: "Books through tools", text: "The agent uses tool calling to answer patient queries and book visits through backend functions." },
      { title: "Asks before it acts", text: "Every booking or change needs explicit confirmation from the user first." },
      { title: "Answers from the clinic's knowledge", text: "A searchable knowledge base grounds replies in retrieved content to reduce hallucination." },
      { title: "Works by voice", text: "On-device speech-to-text and text-to-speech, plus web and mobile push notifications." },
      { title: "Hands over to a person", text: "When a patient asks for someone, the chat moves to the clinic's inbox. Staff reply in the same window, then hand it back to the receptionist." },
      { title: "A dashboard for the clinic", text: "Staff manage the calendar, services, doctors and knowledge base, and set how the receptionist talks." },
    ],
    concepts: [
      { title: "Multi-tenant isolation", text: "Clinic and tenant IDs and sensitive data are injected server-side and never exposed to the model, following least privilege." },
      { title: "Human in the loop", text: "The model can propose a write. Only the user can approve it." },
      { title: "Concurrency control", text: "PostgreSQL unique constraints and row-level locking prevent double-booking and race conditions." },
      { title: "Retrieval grounding", text: "Replies are built from retrieved clinic content instead of the model's memory." },
    ],
    results: [{ value: "600+", label: "automated backend tests" }],
    screenshots: [
      web("receptionist-landing", "Landing page", "AI Receptionist home page: your front desk, answering every message, with a sample chat and a calendar"),
      web("receptionist-book", "Patient booking page", "Clinic booking page with a Talk to Maya voice button, the list of doctors and a chat box"),
      web("receptionist-chat", "Booking by chat", "Chat where Maya proposes a skin consultation slot, asks the patient to confirm, and books it after they say yes", 1280, 720),
      web("receptionist-calendar", "Clinic calendar", "Week calendar showing two booked skin consultations"),
      web("receptionist-handoff", "Hand-off to staff", "Conversations inbox with a call-back request marked Needs a person"),
      web("receptionist-knowledge", "Knowledge base", "Knowledge page listing clinic questions such as parking, payment and opening hours, each marked Ready"),
      web("receptionist-setup", "Receptionist setup", "Settings for the receptionist's name, greeting and tone, with a booking link, QR code and a test chat"),
      web("receptionist-staff", "Doctors and services", "Staff page listing four doctors and the services each one offers"),
    ],
    github: "https://github.com/Akshat01-akt/appointment_chatbot",
    demo: "",
  },
  {
    slug: "songzy",
    name: "Songzy",
    kind: "Music quiz game",
    summary: "A music quiz with six modes, a daily challenge and live multiplayer, on Android and web.",
    categories: ["Flutter", "Full-stack"],
    workProject: false,
    cover: "songzy",
    stack: ["Flutter", "Riverpod", "FastAPI", "Redis", "Supabase"],
    problem: "Players hear a short clip and name the song, artist or album. The hard part is everything around that moment: clips, scoring, streaks and leaderboards that stay right while people play each other live.",
    role: "I designed the core game loop in Flutter with Riverpod, the FastAPI backend that serves the questions, the Redis leaderboards and the WebSocket multiplayer, then deployed it on Railway.",
    architecture: [
      { title: "Clients", nodes: ["Android", "Web"], detail: "The Android app and the web app share one API." },
      { title: "API", nodes: ["FastAPI", "WebSocket"], detail: "The API serves the game. WebSockets carry 1v1 and room matches." },
      { title: "Data", nodes: ["Redis", "Supabase"], detail: "Redis sorted sets rank the leaderboards. Supabase handles sign-in and data." },
    ],
    features: [
      { title: "Six quiz modes", text: "Random, artist, genre, playlist, custom and a daily challenge." },
      { title: "Live multiplayer", text: "1v1 and room-based matches over WebSockets." },
      { title: "Scores and streaks", text: "Per-question scoring, streaks, results and replay, with ranked leaderboards." },
      { title: "Android and web", text: "Both clients share a single API." },
    ],
    concepts: [
      { title: "Real-time messaging", text: "A WebSocket backend for 1v1 and room-based play, deployed on Railway." },
      { title: "In-memory ranking", text: "Redis sorted sets keep every leaderboard in order." },
      { title: "Quiz state", text: "Riverpod manages clip playback, answers, scoring and streaks." },
      { title: "One API, two clients", text: "Android and web use the same backend." },
    ],
    results: [{ value: "6", label: "quiz modes" }],
    screenshots: [],
    github: "https://github.com/Akshat01-akt/song_guessor",
    demo: "https://song-guessor.vercel.app/login",
  },
  {
    slug: "process-pulse",
    name: "Process Pulse",
    kind: "ESS / HRMS app",
    summary: "The HR app 10,000+ people use across the whole employee life cycle, from check-in to documents.",
    categories: ["Flutter"],
    workProject: true,
    cover: "pulse",
    stack: ["Flutter", "GetX", "Dio", "REST APIs", "FCM", "AWS S3"],
    problem: "Employees need one place for attendance, documents and everyday HR requests. The company needs check-ins it can trust, with no one marking attendance for someone else.",
    role: "I built the Flutter app with GetX and Dio, including face-detection attendance, the on-site location tracker, OTP login, push notifications and S3 document storage. I built and tested it for Android and iOS.",
    architecture: [
      { title: "App", nodes: ["Android", "iOS"], detail: "One Flutter codebase, with GetX for state." },
      { title: "Sign-in", nodes: ["OTP login"], detail: "Employees sign in with a one-time password." },
      { title: "Network", nodes: ["Dio", "REST APIs"], detail: "Dio talks to 100+ REST endpoints." },
      { title: "Services", nodes: ["AWS S3", "FCM"], detail: "Documents are stored in S3. Notifications go out through FCM." },
    ],
    features: [
      { title: "Face-detection attendance", text: "On-device face detection verifies who is checking in, which prevents proxy attendance." },
      { title: "On-site tracking", text: "Staff on site mark hourly attendance from where they are." },
      { title: "Documents and alerts", text: "S3 document storage and FCM push notifications." },
      { title: "Full employee life cycle", text: "One app for Android and iOS, with OTP login." },
    ],
    concepts: [
      { title: "On-device ML", text: "Face detection runs on the phone at each attendance check-in." },
      { title: "Location services", text: "On-site presence is tracked for hourly attendance." },
      { title: "Large API surface", text: "100+ REST endpoints behind one mobile client, called through Dio." },
      { title: "State and dependencies", text: "GetX manages state and injects dependencies across the app." },
    ],
    results: [
      { value: "10,000+", label: "users" },
      { value: "100+", label: "REST endpoints" },
      { value: "99.9%", label: "uptime" },
    ],
    screenshots: [
      screen("pulse-activities", "Activities", "Process Pulse activities grid with awards, certification, tours, documents and onboarding policy"),
      screen("pulse-tours", "Tour requests", "Process Pulse tour list with status and date filters and one pending domestic tour"),
      screen("pulse-feedback", "Feedback to HR", "Process Pulse feedback form that sends a message to HR"),
      screen("pulse-profile", "Employee profile", "Process Pulse profile menu with address, documents, nominee, bank and family sections"),
      screen("pulse-leave", "Leave balance", "Process Pulse leave summary with balances by leave type and a month picker"),
    ],
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.processpulse.hrms",
  },
  {
    slug: "job24",
    name: "Job24",
    kind: "Job discovery portal",
    summary: "A job portal that carries 5,000+ job seekers from registration to application.",
    categories: ["Flutter"],
    workProject: true,
    cover: "job24",
    stack: ["Flutter", "GetX", "Dio", "REST APIs", "Deep Links"],
    problem: "Looking for work takes many steps, from registering to applying. Job24 keeps them in one app, and a shared link opens the exact job instead of a home page.",
    role: "I built the Flutter app across the whole flow, with GetX for state, a Dio layer for the REST APIs, and deep links into individual listings. It's live on Android and iOS.",
    architecture: [
      { title: "Entry", nodes: ["Deep link", "App icon"], detail: "A shared link opens one specific job listing." },
      { title: "App", nodes: ["Flutter", "GetX"], detail: "The app routes straight to the right screen." },
      { title: "Network", nodes: ["Dio", "REST APIs"], detail: "Listings and applications travel over REST." },
    ],
    features: [
      { title: "The whole job search", text: "Registration, discovery and application in one flow." },
      { title: "Links that land", text: "Deep links open the exact job listing that was shared." },
    ],
    concepts: [
      { title: "Deep linking", text: "A URL maps to a specific listing inside the app." },
      { title: "End-to-end flow", text: "Covers every step from registration to application." },
    ],
    results: [{ value: "5,000+", label: "active job seekers" }],
    screenshots: [
      screen("job24-home", "Home", "Job24 home screen with job search, industry categories and recent jobs"),
      screen("job24-jobs", "All jobs", "Job24 list of openings with location, pay and job type"),
      screen("job24-signin", "Sign in", "Job24 sign-in screen with email, password and create account"),
      screen("job24-categories", "Categories", "Job24 category grid covering 37 industries"),
      screen("job24-applied", "Applied jobs", "Job24 applied jobs screen with totals and one active application"),
      screen("job24-application", "Application status", "Job24 application details with status, date and attached resume"),
      screen("job24-profile", "Career profile", "Job24 profile with resume, work experience, education and career preferences"),
    ],
    github: "",
    demo: "https://play.google.com/store/apps/details?id=com.sigmastaffing.job24",
  },
];

export const featuredSlugs = ["ai-receptionist", "process-pulse", "songzy"];

export const experience = [
  {
    role: "Junior Software Engineer",
    company: "Sigma Staffing Solutions Pvt. Ltd.",
    start: "Mar 2026",
    end: "Present",
    points: [
      "Built Process Pulse, a Flutter ESS / HRMS app serving 10,000+ users across the employee life cycle.",
      "Added face-detection attendance with on-device ML to prevent proxy check-ins.",
      "Built a location tracker that lets on-site staff mark hourly attendance.",
      "Integrated 100+ REST endpoints, push notifications, OTP login and S3 storage, sustaining 99.9% uptime.",
      "Built Job24, a job portal with 5,000+ active job seekers and deep links to individual listings.",
    ],
    /** Any skill name from skillGroups. Its animation plays on the card. */
    demo: "Flutter",
    projects: ["process-pulse", "job24"],
  },
  {
    role: "Flutter Developer Trainee",
    company: "Sigma Staffing Solutions Pvt. Ltd.",
    start: "Aug 2025",
    end: "Feb 2026",
    points: ["Turned 10+ API contracts into reusable modules, reducing setup time by 40% per sprint."],
    demo: "REST APIs",
    projects: [],
  },
  {
    role: "MERN Stack Intern",
    company: "Shape My Skills",
    start: "Jun 2024",
    end: "Sep 2024",
    points: ["Launched 2 full-stack web apps.", "Wrote 10+ RESTful routes with zero rollbacks."],
    demo: "MongoDB",
    projects: [],
  },
];

export type Presentation = {
  title: string;
  event: string;
  dates: string;
  venue: string;
  text: string;
  tags: string[];
  certificate: { src: string; alt: string; width: number; height: number };
};

export const education = {
  presentations: [
    {
      title: "Combating Cyber Abuse: A Toxic Comment Detection Model Using Deep Learning",
      event: "3rd International Conference on Communication, Security and Artificial Intelligence (ICCSAI-2025)",
      dates: "4 to 6 April 2025",
      venue: "Galgotias University, Greater Noida",
      text: "I presented the paper on our final-year project, a toxic comment analyzer built in Python. It uses deep learning to detect abusive comments.",
      tags: ["Python", "Deep Learning", "Final-year project"],
      certificate: { src: "/education/certificate-iccsai-2025.webp", alt: "Certificate of Presentation awarded to Akshat Tripathi at ICCSAI-2025, Galgotias University", width: 1600, height: 1169 },
    },
  ] as Presentation[],
  collegePhotos: [
    { src: "/education/college-institute.webp", alt: "Front of the Babu Banarasi Das institute building", width: 257, height: 148 },
    { src: "/education/college-university.webp", alt: "BBD University building at sunset", width: 148, height: 148 },
  ],
  school: {
    name: "New Era School",
    /** Optional, e.g. "CBSE". Hidden while empty, like the years below. */
    board: "",
    results: [
      { level: "Intermediate (12th)", percent: 88, year: "" },
      { level: "High school (10th)", percent: 90.4, year: "" },
    ],
    photos: [
      { src: "/education/school-campus.webp", alt: "School campus with three floors of arched corridors around a lawn", width: 1360, height: 560 },
      { src: "/education/school-building.webp", alt: "School building with flags along the roof", width: 480, height: 300 },
    ],
  },
  degree: "B.Tech, Information Technology",
  college: "Babu Banarasi Das Institute of Technology and Management (BBDITM)",
  university: "AKTU",
  start: "Dec 2021",
  end: "Jun 2025",
  cgpa: 7.0,
  cgpaMax: 10,
  /** e.g. { title: "…", issuer: "…", year: "2026", url: "" } */
  certifications: [] as { title: string; issuer: string; year: string; url: string }[],
  achievements: [] as string[],
};
