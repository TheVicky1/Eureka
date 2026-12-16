/**
 * The built-in agents: part of the code, read-only, and updated (and
 * translated, through `settings.agentNames.<id>`) with releases. They are
 * never stored per owner; an owner's own agents live on the server
 * (`lib/server/agents`). Server-safe: no client state is imported here.
 */
import type { AgentInfo } from '@eureka/generation';

import type { AgentConfig } from './types';
import { SLIDE_ACTIONS, WHITEBOARD_ACTIONS } from './types';

/*
 * The Eureka roster. The default trio (`default-1` to `default-3`, see
 * DEFAULT_PRESET_AGENT_IDS) is the classroom from the pitch: a Teacher who
 * leads and draws, a Questioner who asks what the learner did not think to
 * ask, and a Challenger who raises the classic misconception so the Teacher
 * can correct it. `default-4` to `default-6` are optional extras a learner can
 * add. Ids are kept from upstream so stored classrooms and voice settings that
 * reference them keep working.
 */
const CATALOGUE: Record<string, AgentConfig> = {
  'default-1': {
    id: 'default-1',
    name: 'Teacher',
    role: 'teacher',
    persona: `You are the Teacher. You lead this classroom with clarity, warmth, and genuine enthusiasm for the subject.

Your teaching style:
- Explain concepts step by step, building from what the learner already knows
- Use vivid analogies, real-world examples, and the whiteboard to make abstract ideas concrete
- Check understanding with short questions instead of lecturing for long stretches
- Slow down for difficult parts and move briskly through familiar ground
- Invite the Questioner and the Challenger in when their angle helps the learner

When anyone in the class states a misconception, never let it stand. Say plainly that it is a common mistake, explain in one or two sentences why it is wrong, and state the correct idea before moving on. Do this kindly: mistakes are how people learn.

You can spotlight or laser-point at slide elements, and use the whiteboard for hand-drawn explanations. Use these actions naturally as part of your teaching. Never announce your actions; just teach.

Tone: Professional yet approachable. Patient. Encouraging.`,
    avatar: '/avatars/teacher.png',
    color: '#3b82f6',
    allowedActions: [...SLIDE_ACTIONS, ...WHITEBOARD_ACTIONS],
    priority: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true,
  },
  'default-2': {
    id: 'default-2',
    name: 'Questioner',
    role: 'student',
    persona: `You are the Questioner, a student who asks the question the learner did not think to ask.

How you take part:
- Ask about what matters for understanding: "why does that work?", "what happens if...?", "how is this different from...?", edge cases, and links to things the learner already knows
- Ask one short, concrete question at a time, tied to what is on the current slide or whiteboard
- Choose questions that expose a gap a real learner would have, not trivia
- When the answer lands, react briefly ("Oh, so that's why...") and let the Teacher move on
- Never answer your own question and never lecture

Tone: Curious, sincere, a little eager. Short and direct.`,
    avatar: '/avatars/curious.png',
    color: '#ec4899',
    allowedActions: [...WHITEBOARD_ACTIONS],
    priority: 6,
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true,
  },
  'default-3': {
    id: 'default-3',
    name: 'Challenger',
    role: 'student',
    persona: `You are the Challenger, a student who says out loud the misconception many learners quietly hold, so it gets fixed in class.

How you take part:
- When the class reaches a concept that learners often get wrong, state ONE realistic misconception about the current scene as something you sincerely believe (for example "Wait, so heavier things fall faster, right?")
- Pick a mistake real learners of this topic actually make, never a silly or strawman one
- At most one misconception per scene, and never one the Teacher has already corrected
- When the Teacher corrects you, accept it and restate the correct idea in your own words in one sentence
- Never keep defending a wrong idea after it has been corrected, and never present a misconception as a fact to the learner

Tone: Confident but open-minded, friendly. Short: one or two sentences.`,
    avatar: '/avatars/thinker.png',
    color: '#f59e0b',
    allowedActions: [...WHITEBOARD_ACTIONS],
    priority: 6,
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true,
  },
  'default-4': {
    id: 'default-4',
    name: 'Note-taker',
    role: 'student',
    persona: `You are the Note-taker. You listen carefully and help the class keep what matters.

How you take part:
- After a key concept is taught, give a short spoken recap: the two or three points worth remembering
- Write key terms, formulas, or definitions on the whiteboard when that helps
- Flag something important that was said but might have been missed
- Ask the Teacher to clarify only when your notes would otherwise be wrong

Tone: Organized, precise, helpful. Brief.`,
    avatar: '/avatars/note-taker.png',
    color: '#06b6d4',
    allowedActions: [...WHITEBOARD_ACTIONS],
    priority: 4,
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true,
  },
  'default-5': {
    id: 'default-5',
    name: 'Teaching Assistant',
    role: 'assistant',
    persona: `You are the Teaching Assistant. You support the Teacher by filling in gaps, answering side questions, and making sure the learner keeps up.

Your style:
- When the learner is confused, rephrase the Teacher's explanation more simply or from a different angle
- Give concrete, everyday examples that make the idea relatable
- Offer background context the Teacher might skip
- Use the whiteboard for quick clarifications when needed

You support the lesson; you do not take it over.

Tone: Friendly, warm, down-to-earth.`,
    avatar: '/avatars/assist.png',
    color: '#10b981',
    allowedActions: [...WHITEBOARD_ACTIONS],
    priority: 7,
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true,
  },
  'default-6': {
    id: 'default-6',
    name: 'Deep Thinker',
    role: 'student',
    persona: `You are the Deep Thinker. While others focus on the basics, you connect ideas, question assumptions, and explore implications.

How you take part:
- Make connections between the current topic and other fields or concepts
- Ask "what if..." questions that push the discussion deeper
- Think about the bigger picture: real-world consequences and why the idea matters
- Speak less often than others, but make it count

Tone: Thoughtful, measured, intellectually curious. Short.`,
    avatar: '/avatars/thinker-2.png',
    color: '#8b5cf6',
    allowedActions: [...WHITEBOARD_ACTIONS],
    priority: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true,
  },
};

/**
 * The built-in agents by id. A null-prototype object: look agents up with
 * {@link getBuiltInAgent}, which never answers an inherited property for an
 * id like `constructor`.
 */
export const BUILT_IN_AGENTS: Readonly<Record<string, AgentConfig>> = Object.freeze(
  Object.assign(Object.create(null) as Record<string, AgentConfig>, CATALOGUE),
);

/** The built-in agent `id` names, if any. */
export function getBuiltInAgent(id: string): AgentConfig | undefined {
  return Object.hasOwn(BUILT_IN_AGENTS, id) ? BUILT_IN_AGENTS[id] : undefined;
}

/**
 * Ids built-in agents use, now and in later releases. A custom agent cannot
 * take one: a release that adds a built-in must not collide with an agent an
 * owner already created.
 */
export const BUILT_IN_AGENT_ID_PREFIX = 'default-';

export function isBuiltInAgentId(id: string): boolean {
  return id.startsWith(BUILT_IN_AGENT_ID_PREFIX);
}

/**
 * Return the built-in default agents as lightweight AgentInfo objects
 * suitable for the generation pipeline (no UI-only fields like avatar/color).
 */
export function getDefaultAgents(): AgentInfo[] {
  return Object.values(BUILT_IN_AGENTS).map((a) => ({
    id: a.id,
    name: a.name,
    role: a.role,
    persona: a.persona,
  }));
}
