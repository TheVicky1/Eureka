export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'The Classroom', href: '#showcase' },
  { label: 'Architecture', href: '#how-it-works' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Open Source', href: '#open-source' },
];

export interface CapabilityStripItem {
  id: 'generated' | 'interactive' | 'agents' | 'pace';
  title: string;
  description: string;
}

export const CAPABILITY_STRIP: CapabilityStripItem[] = [
  {
    id: 'generated',
    title: 'Notes-Grounded Synthesis',
    description: 'Transforms PDFs, decks, or handwritten notes into page-cited classroom scenes.',
  },
  {
    id: 'agents',
    title: 'Three-Role Seminar Roster',
    description: 'Teacher, Questioner, and Challenger debate and resolve misconceptions live.',
  },
  {
    id: 'interactive',
    title: 'Simulations & Verified PBL',
    description: 'In-browser 3D, physics, and algorithm sandboxes plus test-verified projects.',
  },
  {
    id: 'pace',
    title: 'Provider-Neutral & Portable',
    description: 'Run on Claude, OpenAI, Gemini, or Ollama—export to PPTX, offline HTML, or MP4.',
  },
];

/**
 * The people in a Eureka classroom. Roles mirror the app's built-in agents
 * (lib/orchestration/registry/built-in.ts); avatars are the ones the app shows.
 */
export interface ClassroomSeat {
  id: 'teacher' | 'assistant' | 'curious' | 'thinker' | 'notes' | 'you';
  name: string;
  job: string;
  /** One short line, shown when the role is selected. */
  description: string;
  avatar: string | null;
}

export const CLASSROOM_SEATS: ClassroomSeat[] = [
  {
    id: 'teacher',
    name: 'Teacher',
    job: 'Leads the lesson',
    description: 'Explains step by step, drawing on the board as it goes.',
    avatar: '/avatars/teacher-2.png',
  },
  {
    id: 'assistant',
    name: 'Teaching assistant',
    job: 'Explains it another way',
    description: 'Says it again, more simply, when you get stuck.',
    avatar: '/avatars/assist-2.png',
  },
  {
    id: 'curious',
    name: 'Curious classmate',
    job: 'Asks the questions',
    description: 'Asks the “why?” you were already thinking.',
    avatar: '/avatars/curious-2.png',
  },
  {
    id: 'thinker',
    name: 'Thinker',
    job: 'Pushes back',
    description: 'Asks “what if…?” so every idea gets tested.',
    avatar: '/avatars/thinker-2.png',
  },
  {
    id: 'notes',
    name: 'Note-taker',
    job: 'Writes it down',
    description: 'Turns each idea into notes you can revise from.',
    avatar: '/avatars/note-taker-2.png',
  },
  {
    id: 'you',
    name: 'You',
    job: 'Join in any time',
    description: 'Type or speak any time. The class stops to answer.',
    avatar: null,
  },
];

export interface WorkflowStep {
  number: string;
  roman: string;
  id: 'choose' | 'generate' | 'explore' | 'deepen';
  title: string;
  description: string;
  annotation: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    roman: 'I',
    id: 'choose',
    title: 'Ingest & ground your material',
    description:
      'Upload a lecture PDF, slide deck, DOCX, photo of handwritten notes, or enter a topic. Eureka extracts structure, equations, and page references—never generic filler.',
    annotation: 'PDF · PPTX · notes · topic',
  },
  {
    number: '02',
    roman: 'II',
    id: 'generate',
    title: 'Orchestrate a multi-agent seminar',
    description:
      'Choose a pedagogical approach—Feynman, Predict–Observe–Explain, or Socratic ZPD—and Eureka builds a scene-by-scene syllabus for Teacher, Questioner, and Challenger.',
    annotation: '26 built-in teaching skills',
  },
  {
    number: '03',
    roman: 'III',
    id: 'explore',
    title: 'Learn live on board & sandbox',
    description:
      'Watch derivations unfold on the shared whiteboard in sync with distinct agent voices, manipulate interactive simulations, and interrupt out loud whenever a step jumps too fast.',
    annotation: 'Voice + whiteboard + 3D',
  },
  {
    number: '04',
    roman: 'IV',
    id: 'deepen',
    title: 'Prove mastery & take it anywhere',
    description:
      'AI-graded quizzes pinpoint exactly where you slipped and revisit missed scenes, PBL v3 checks code against real tests, and exports package the whole class offline.',
    annotation: 'Real tests · PPTX · HTML · MP4',
  },
];

export interface CoreCapability {
  id: string;
  roman: string;
  title: string;
  description: string;
  note: string;
}

export const CORE_CAPABILITIES: CoreCapability[] = [
  {
    id: 'multi-agent',
    roman: 'I',
    title: 'Socratic multi-agent classroom dynamics',
    description:
      'Solo chatbots flatten nuance into a single agreeable monologue. Eureka casts a Teacher who explains and draws, a Questioner who asks what you forgot to ask, and a Challenger who deliberately raises the classic misconception so the room resolves it live.',
    note: 'Teacher · Questioner · Challenger',
  },
  {
    id: 'simulations',
    roman: 'II',
    title: 'Deep Interactive Mode & live sandboxes',
    description:
      'When a diagram isn’t enough, Eureka generates sandboxed interactive scenes—physics trajectories, graph traversals, 3D geometries, and live code editors—wired so teaching agents can observe your inputs and coach you in context.',
    note: 'Three.js · ECharts · Monaco',
  },
  {
    id: 'assessments',
    roman: 'III',
    title: 'Adaptive quizzes & test-verified projects',
    description:
      'Open-ended and MCQ grading explains why an answer missed and links straight back to the scene to revisit. At the end of a lesson, Project-Based Learning v3 moves you into a real code workspace where completion is decided by passing actual tests.',
    note: 'Where you slipped + PBL v3',
  },
  {
    id: 'portability',
    roman: 'IV',
    title: 'Provider-neutral models, exports & chat apps',
    description:
      'Run the exact same classroom on Claude, OpenAI, Gemini, or local Ollama with zero vendor lock-in. Export to PPTX, single-file offline HTML, portable ZIP, or MP4—or trigger classroom generation straight from Telegram and Slack via OpenClaw.',
    note: 'Any LLM · Offline HTML · OpenClaw',
  },
];

export interface ExampleTopic {
  id: 'neural' | 'solar' | 'dsa' | 'flight';
  subject: string;
  approach: string;
  title: string;
  description: string;
}

export const EXAMPLE_TOPICS: ExampleTopic[] = [
  {
    id: 'neural',
    subject: 'Machine Learning',
    approach: 'Feynman Learning',
    title: 'How backpropagation updates weights',
    description:
      'Derive the chain rule on the chalkboard while the Challenger questions vanishing gradients and you explain the update step back.',
  },
  {
    id: 'dsa',
    subject: 'Computer Science',
    approach: 'Deep Interactive',
    title: 'Graph traversals & shortest paths',
    description:
      'Step through BFS frontiers and Dijkstra queues interactively, then verify your implementation against unit tests in PBL v3.',
  },
  {
    id: 'flight',
    subject: 'Classical Physics',
    approach: 'Predict–Observe–Explain',
    title: 'Projectile motion & airfoil lift',
    description:
      'Predict complementary launch angles before the simulation reveals range symmetry, reconciling intuition with equations.',
  },
  {
    id: 'solar',
    subject: 'Operating Systems',
    approach: 'Socratic / ZPD',
    title: 'Preemptive CPU scheduling & deadlocks',
    description:
      'Trace SRTF Gantt charts directly from lecture slides while Questioner probes context-switch overhead and starvation.',
  },
];
