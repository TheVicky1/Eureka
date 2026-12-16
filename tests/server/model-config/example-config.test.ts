/**
 * The shipped example (`eureka.example.yml`) and every `eureka.yml` block
 * in the documentation and READMEs must parse with the real schema, so the
 * examples cannot drift from what the server accepts.
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { parseModelConfig, type ConfigEnv } from '@/lib/server/model-config/eureka-yml';

const ROOT = path.resolve(__dirname, '../../..');

const DOCS = path.join(ROOT, 'packages/docs/content/docs');

/** A value for every `${VAR}` the text references, as if the environment set them. */
function envFor(text: string): ConfigEnv {
  const env: Record<string, string> = {};
  for (const [, name] of text.matchAll(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g)) env[name] = 'set';
  return env;
}

interface Block {
  where: string;
  text: string;
}

/**
 * Fenced YAML blocks that are eureka.yml: in the docs, those titled
 * `eureka.yml`; in the READMEs (no titles), those that declare a preset.
 */
function eurekaBlocks(file: string, { titled }: { titled: boolean }): Block[] {
  const source = fs.readFileSync(file, 'utf-8');
  const blocks: Block[] = [];
  for (const match of source.matchAll(/^```ya?ml([^\n]*)\n([\s\S]*?)^```/gm)) {
    const [, info, text] = match;
    const isConfig = titled ? /title="eureka\.yml"/.test(info) : /^\s*preset:/m.test(text);
    if (!isConfig) continue;
    const line = source.slice(0, match.index).split('\n').length;
    blocks.push({ where: `${path.relative(ROOT, file)}:${line}`, text });
  }
  return blocks;
}

describe('eureka.yml examples', () => {
  it('eureka.example.yml parses with the schema', () => {
    const text = fs.readFileSync(path.join(ROOT, 'eureka.example.yml'), 'utf-8');
    const config = parseModelConfig(text, { file: 'eureka.example.yml', env: envFor(text) });
    expect(config.slots?.llm).toBeDefined();
    expect(Object.keys(config.providers ?? {})).not.toHaveLength(0);
  });

  const docs = fs
    .readdirSync(DOCS)
    .filter((name) => name.endsWith('.mdx'))
    .flatMap((name) => eurekaBlocks(path.join(DOCS, name), { titled: true }));
  const readmes = ['README.md'].flatMap((name) =>
    eurekaBlocks(path.join(ROOT, name), { titled: false }),
  );

  it('the documentation has eureka.yml examples to check', () => {
    expect(docs.length).toBeGreaterThan(0);
    expect(readmes.length).toBeGreaterThan(0);
  });

  it.each([...docs, ...readmes].map((block) => [block.where, block.text]))(
    '%s parses with the schema',
    (where, text) => {
      expect(() => parseModelConfig(text, { file: where, env: envFor(text) })).not.toThrow();
    },
  );
});
