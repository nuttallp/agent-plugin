import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PUBLIC_CLAUDE_SKILLS } from './public-skills.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
// This file runs in two places. In Clypmint's own repository ChatGPT lives beside this package, at integrations/chatgpt, and everything else
// is under integrations/claude. In the public repository (scripts/integrations/export-agent-plugin.mjs) it is one folder with chatgpt/ inside.
const SOURCE_REPO = existsSync(resolve(root, '../../scripts/integrations/export-agent-plugin.mjs'));
const abs = (path) => resolve(SOURCE_REPO && String(path).startsWith('chatgpt/') ? resolve(root, '..') : root, path);
const read = (path) => readFileSync(abs(path), 'utf8');
const json = (path) => JSON.parse(read(path));
const openai = json('chatgpt/plugin.json');
const codex = json('plugins/clypmint-codex/plugin.json');
const claude = json('plugins/clypmint/.claude-plugin/plugin.json');
assert.equal(openai.version, codex.version);
assert.equal(openai.version, claude.version);
assert.equal(claude.repository, 'https://github.com/nuttallp/agent-plugin');
assert.equal(claude.privacyPolicyUrl, 'https://clypmint.com/legal/privacy');
assert.ok(existsSync(resolve(root, 'plugins/clypmint', claude.icon)));
for (const file of readdirSync(resolve(root, 'plugins/clypmint/skills'), { recursive: true }))
  assert.ok(!String(file).includes('.test.'), 'Test fixtures must not ship in the plugin');
assert.equal(codex.extensions['com.openai'].review, undefined);
// A skill only the Claude plugin carries (OpenAI imports at most five; scripts/integrations/build-skill-catalog.mjs): no canonical copy.
const CLAUDE_ONLY = ['post-trial-reels'];
// v2 skills served by the guide tool. OpenAI imports at most five plugin skills, so these ride the Claude plugin and the guide tool; the ChatGPT instructions point at guide.
const TOOLKIT = ['ap-vox-motion', 'copy-reference', 'hyperframes', 'hyperframes-cli', 'hyperframes-field-notes', 'hyperframes-registry', 'media-use', 'reference-decode', 'video-sound-design', 'visual-abundance'];
for (const [base, main] of [
  ['chatgpt', 'edit-video'],
  ['plugins/clypmint-codex', 'edit-video'],
  ['plugins/clypmint', 'clypmint-video-editing'],
]) {
  const names = readdirSync(abs(`${base}/skills`)).sort();
  // The public repository carries the public list; Clypmint's own repository carries the toolkit too (scripts/integrations/export-agent-plugin.mjs).
  const extra = base !== 'plugins/clypmint' ? [] : SOURCE_REPO ? [...CLAUDE_ONLY, ...TOOLKIT] : PUBLIC_CLAUDE_SKILLS.filter((name) => CLAUDE_ONLY.includes(name) || TOOLKIT.includes(name));
  assert.deepEqual(names, ['ad-with-three-hooks', 'canvas-editing', 'clip-podcast-into-shorts', main, 'month-of-faceless-posts', ...extra].sort());
  for (const name of names) {
    if (CLAUDE_ONLY.includes(name) || TOOLKIT.includes(name)) {
      assert.match(read(`${base}/skills/${name}/SKILL.md`), new RegExp(`^---\\nname: ${name}\\n`, 'u'));
      continue;
    }
    const canonicalName = name === 'clypmint-video-editing' ? 'edit-video' : name;
    const canonical = `chatgpt/skills/${canonicalName}`;
    const target = `${base}/skills/${name}`;
    for (const entry of readdirSync(abs(canonical), {
      recursive: true,
      withFileTypes: true,
    }).filter((x) => x.isFile())) {
      const path = `${entry.parentPath}/${entry.name}`.slice(abs(canonical).length + 1);
      const expected = read(`${canonical}/${path}`);
      const actual = read(`${target}/${path}`).replace(
        'name: clypmint-video-editing',
        'name: edit-video',
      );
      assert.equal(actual, expected, `${target}/${path} drift`);
    }
    const metadata = read(`${target}/agents/openai.yaml`);
    assert.ok(metadata.includes('allow_implicit_invocation: true'));
    assert.ok(metadata.includes('https://clypmint.com/mcp'));
  }
}
for (const item of json('.agents/plugins/marketplace.json').plugins)
  assert.ok(existsSync(resolve(root, item.source.path, 'plugin.json')));
for (const item of json('.claude-plugin/marketplace.json').plugins)
  assert.ok(existsSync(resolve(root, item.source, '.claude-plugin/plugin.json')));
for (const path of [
  'chatgpt/mcp.json',
  'plugins/clypmint-codex/mcp.json',
  'plugins/clypmint/.mcp.json',
])
  assert.equal(json(path).mcpServers.clypmint.url, 'https://clypmint.com/mcp');
console.log(
  `PASS v${openai.version}: all five skills (and the Claude plugin's own), dependencies, resources and marketplace paths agree across hosts.`,
);

// The directory edition is intentionally independent of the full-generation package.
const editing = json('plugins/clypmint-editing/.claude-plugin/plugin.json');
assert.equal(editing.name, 'clypmint-editing');
assert.equal(json('plugins/clypmint-editing/.mcp.json').mcpServers['clypmint-editing'].url, 'https://clypmint.com/mcp/claude-editing');
assert.deepEqual(readdirSync(resolve(root, 'plugins/clypmint-editing/skills')).sort(), ['correct-video-captions','edit-existing-video','reframe-existing-video']);
for (const file of readdirSync(resolve(root, 'plugins/clypmint-editing'), {recursive:true}))
  assert.ok(!/\.(?:mjs|js|py|sh|ts)$/u.test(String(file)), 'Editing edition has no executable scripts');
console.log('PASS restricted Claude editing package and three static skills.');
