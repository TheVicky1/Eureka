/**
 * The Eureka roster: the default trio is Teacher, Questioner and Challenger,
 * every built-in agent has an English name, and the personas carry the
 * misconception loop (the Challenger raises one, the Teacher corrects it).
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  BUILT_IN_AGENTS,
  getBuiltInAgent,
  getDefaultAgents,
} from '@/lib/orchestration/registry/built-in';
import { DEFAULT_PRESET_AGENT_IDS } from '@/lib/server/generation/run/engine';

const NON_LATIN = /[^\u0000-ɏ‘-”]/u;

describe('Eureka built-in roster', () => {
  it('makes the default trio Teacher, Questioner and Challenger', () => {
    const trio = DEFAULT_PRESET_AGENT_IDS.map((id) => getBuiltInAgent(id));
    expect(trio.map((agent) => [agent?.name, agent?.role])).toEqual([
      ['Teacher', 'teacher'],
      ['Questioner', 'student'],
      ['Challenger', 'student'],
    ]);
  });

  it('has exactly one teacher and gives every agent an English name', () => {
    const agents = Object.values(BUILT_IN_AGENTS);
    expect(agents.filter((agent) => agent.role === 'teacher')).toHaveLength(1);
    for (const agent of agents) {
      expect(agent.name, agent.id).not.toMatch(NON_LATIN);
      expect(agent.persona, agent.id).not.toMatch(NON_LATIN);
    }
  });

  it('gives each built-in agent its own avatar and colour', () => {
    const agents = Object.values(BUILT_IN_AGENTS);
    expect(new Set(agents.map((agent) => agent.avatar)).size).toBe(agents.length);
    expect(new Set(agents.map((agent) => agent.color)).size).toBe(agents.length);
    for (const agent of agents) {
      expect(fs.existsSync(path.join(process.cwd(), 'public', agent.avatar)), agent.avatar).toBe(
        true,
      );
    }
  });

  it('writes the misconception loop into the Challenger and Teacher personas', () => {
    expect(getBuiltInAgent('default-3')?.persona).toMatch(/ONE realistic misconception/);
    expect(getBuiltInAgent('default-3')?.persona).toMatch(/accept it and restate/);
    expect(getBuiltInAgent('default-1')?.persona).toMatch(/misconception, never let it stand/);
  });

  it('hands the generation pipeline the same English roster', () => {
    const names = getDefaultAgents().map((agent) => agent.name);
    expect(names.slice(0, 3)).toEqual(['Teacher', 'Questioner', 'Challenger']);
    expect(names.join(' ')).not.toMatch(NON_LATIN);
  });
});

describe('Eureka roster in the UI strings', () => {
  const localesDir = path.join(process.cwd(), 'lib/i18n/locales');

  it('names the default agents in English in en-US', () => {
    const en = JSON.parse(fs.readFileSync(path.join(localesDir, 'en-US.json'), 'utf-8'));
    const names = JSON.stringify(en).match(/"agentNames":\{[^}]*\}/)?.[0] ?? '';
    expect(names).toContain('"default-1":"Teacher"');
    expect(names).toContain('"default-2":"Questioner"');
    expect(names).toContain('"default-3":"Challenger"');
  });

  it('keeps the upstream Chinese default names out of every non-Chinese locale', () => {
    const upstream = ['AI助教', '显眼包', '好奇宝宝'];
    for (const file of fs.readdirSync(localesDir)) {
      if (file.startsWith('zh-')) continue;
      const text = fs.readFileSync(path.join(localesDir, file), 'utf-8');
      for (const name of upstream) expect(text, `${file} ${name}`).not.toContain(name);
    }
  });
});
