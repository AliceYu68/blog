#!/usr/bin/env node
/**
 * Keep README.md catalog blocks in sync with published posts.
 *
 *   node scripts/sync-readme.mjs
 *   node scripts/sync-readme.mjs --check
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(ROOT, 'src/content/docs/posts');
const README_PATH = path.join(ROOT, 'README.md');
const SITE = 'https://blog.vectoree.ai';

const POST_COUNT_START = '<!-- AUTO:POST_COUNT -->';
const POST_COUNT_END = '<!-- /AUTO:POST_COUNT -->';
const TABLE_START = '<!-- AUTO:TUTORIALS_TABLE:START -->';
const TABLE_END = '<!-- AUTO:TUTORIALS_TABLE:END -->';

const EXCLUDED_SOLUTION_SLUGS = new Set([
  'moon-sling-one-file-browser-game',
  'pocket-tilt-one-file-browser-game',
  'ring-glide-one-file-threejs-game',
  'ship-your-agent-with-vectoree',
  'vectoree-v1-backend-for-ai-agents',
]);

const TUTORIAL_ORDER = [
  'fastapi-native-mcp-server-vectoree-tool-hub',
  'vectoree-cli-project-key-workflow',
  't3-code-vectoree-claude-code-codex',
  'call-models-through-vectoree-gateway',
  'call-gpt-6-2-through-vectoree-gateway',
  'gpt-6-astra-developers-ai-model',
  'ai-agents-vs-ai-assistants',
  'gemini-3-8-flash-ai-coding-agents',
  'gemini-3-8-live-real-time-voice-agents',
  'jev',
  'tiered-routing-one-project-key',
  'compare-gpt-6-3-astra-and-deepseek-v4-1-flash-1214',
  'check-which-deepseek-slug-a-request-uses',
  'read-the-catalog-model-a-call-charged',
  'call-claude-5-6-on-one-vectoree-project-key',
  'issue-cap-and-switch-off-an-employee-key',
  'ship-a-research-app-with-tool-hub',
  'check-the-tls-group-your-node-handshake-negotiated',
  'threejs-product-animation-vision-review',
  'ai-support-ticket-router',
  'llm-prompt-regression-test',
  'llm-cost-per-successful-task',
  'ai-animation-pipeline-claude-seedream-seedance',
];

const TUTORIAL_META = {
  'fastapi-native-mcp-server-vectoree-tool-hub': {
    capability: 'Tool Hub and Model Gateway',
    outcome: 'A FastAPI MCP server with three Support Desk tools, loaded beside Vectoree Tool Hub, then a closed-loop agent reply on one project key.',
  },
  'vectoree-cli-project-key-workflow': {
    capability: 'CLI and project key',
    outcome: 'A linked project and one scoped key under `.vectoree/` that chat, tools, db, and storage share.',
  },
  't3-code-vectoree-claude-code-codex': {
    capability: 'Model Gateway, Tool Hub, and CLI',
    outcome: 'Isolated Claude Code and Codex instances in T3 Code pointed at Vectoree, with Tool Hub MCP and a linked project backend.',
  },
  'call-models-through-vectoree-gateway': {
    capability: 'Model Gateway',
    outcome: 'An OpenAI SDK pointed at `https://vectoree.ai/api/v1` with one project key and `vectoree/auto`.',
  },
  'call-gpt-6-2-through-vectoree-gateway': {
    capability: 'Model Gateway',
    outcome: 'GPT-6.2 Astra and Sol called on one Vectoree endpoint, using the slug search prints or `vectoree/auto`.',
  },
  'gpt-6-astra-developers-ai-model': {
    capability: 'Model Gateway',
    outcome: 'GPT-6 Astra pricing and ids checked, then a first chat completion sent to openai/gpt-6-astra on one project key.',
  },
  'ai-agents-vs-ai-assistants': {
    capability: 'Model Gateway and Tool Hub',
    outcome: 'A side-by-side assistant body and agent body, then both jobs run against one chat-completions endpoint.',
  },
  'gemini-3-8-flash-ai-coding-agents': {
    capability: 'Model Gateway',
    outcome: 'The Gemini 3.8 Flash slug checked on the public page, then google/gemini-3.8-flash sent on one project key.',
  },
  'gemini-3-8-live-real-time-voice-agents': {
    capability: 'Model Gateway',
    outcome: 'One voice-agent turn on one project key: transcribe speech, send the text to google/gemini-3.8-flash, then speak the reply.',
  },
  jev: {
    capability: 'Model Gateway, Tool Hub, Postgres, Auth',
    outcome: 'A typed Jev decision on the project key, then a draft, search, or stored result on that same key.',
  },
  'tiered-routing-one-project-key': {
    capability: 'Model Gateway and routing',
    outcome: 'Six billed calls on one key: Flash 1214 for routine steps, GPT-6.3 Astra for the hard patch, plus a ledger.',
  },
  'compare-gpt-6-3-astra-and-deepseek-v4-1-flash-1214': {
    capability: 'Model Gateway',
    outcome: 'The same refund note sent to two slugs, with time, tokens, list-price math, and a Billing check.',
  },
  'check-which-deepseek-slug-a-request-uses': {
    capability: 'Model Gateway',
    outcome: 'The DeepSeek 1214 slug read on the request, the response, and Usage.',
  },
  'read-the-catalog-model-a-call-charged': {
    capability: 'Model Gateway',
    outcome: 'A named call and a `vectoree/auto` call, with the catalog model read from the response and Usage.',
  },
  'call-claude-5-6-on-one-vectoree-project-key': {
    capability: 'Model Gateway',
    outcome: 'Claude Opus 5.6 and Sonnet 5.6 called on one project key, with the response slug checked against the request. The 5.5 slugs still answer on that key.',
  },
  'issue-cap-and-switch-off-an-employee-key': {
    capability: 'Employee keys',
    outcome: 'An employee key with daily and monthly caps, a model allowlist, rotation, and a switched-off seat.',
  },
  'check-the-tls-group-your-node-handshake-negotiated': {
    capability: 'Deploy',
    outcome: 'The TLS group from a Node handshake, plus a Deploy check that fails a classical curve list.',
  },
  'ship-a-research-app-with-tool-hub': {
    capability: 'Tool Hub, Postgres, Auth, Deploy',
    outcome: 'A research page that stores each search for the signed-in user and deploys to a `vectoree.site` address.',
  },
  'threejs-product-animation-vision-review': {
    capability: 'Model Gateway',
    outcome: 'A two-image quiz score, plus a Python check of whether a vision model reads or guesses hidden text.',
  },
  'ai-support-ticket-router': {
    capability: 'Model Gateway',
    outcome: 'A ticket router that validates quotes and separates a deliberate handoff from an API failure.',
  },
  'llm-prompt-regression-test': {
    capability: 'Model Gateway',
    outcome: 'A six-case prompt comparison that shows when two versions both score 5/6 and which one to keep.',
  },
  'llm-cost-per-successful-task': {
    capability: 'Model Gateway and billing',
    outcome: 'A cost-per-successful-task ledger that includes retries and matches Vectoree Organization Usage.',
  },
  'ai-animation-pipeline-claude-seedream-seedance': {
    capability: 'Model Gateway',
    outcome: 'A storyboard, keyframes, clips, voiceover, and one ffmpeg MP4, with Claude, Seedream, Seedance, and Seed Audio on one project key.',
  },
};

function parseScalar(raw) {
  const value = raw.trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};

  const data = {};
  const lines = match[1].split(/\r?\n/);
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const keyed = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!keyed) {
      i += 1;
      continue;
    }

    const key = keyed[1];
    const rest = keyed[2];

    if (rest === '' || rest === '|' || rest === '>') {
      const items = [];
      i += 1;
      while (i < lines.length && /^\s+-\s+/.test(lines[i])) {
        items.push(parseScalar(lines[i].replace(/^\s+-\s+/, '')));
        i += 1;
      }
      data[key] = items;
      continue;
    }

    if (rest.startsWith('[') && rest.endsWith(']')) {
      data[key] = rest
        .slice(1, -1)
        .split(',')
        .map((part) => parseScalar(part))
        .filter(Boolean);
      i += 1;
      continue;
    }

    data[key] = parseScalar(rest);
    i += 1;
  }

  return data;
}

function escapeCell(value) {
  return String(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function loadPosts() {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith('.mdx') && name !== 'index.mdx')
    .map((name) => {
      const slug = name.replace(/\.mdx$/, '');
      const source = fs.readFileSync(path.join(POSTS_DIR, name), 'utf8');
      const data = parseFrontmatter(source);
      return {
        slug,
        title: typeof data.title === 'string' ? data.title : slug,
        description: typeof data.description === 'string' ? data.description : '',
        category: typeof data.category === 'string' ? data.category : '',
        tags: Array.isArray(data.tags) ? data.tags : [],
        draft: data.draft === true,
        pubDate: typeof data.pubDate === 'string' ? data.pubDate : '',
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

function isFollowAlong(post) {
  if (post.category === 'adopt') return true;
  if (post.category !== 'solution') return false;
  if (EXCLUDED_SOLUTION_SLUGS.has(post.slug)) return false;
  if (post.slug.endsWith('-game')) return false;
  return true;
}

function capabilityFor(post) {
  if (TUTORIAL_META[post.slug]?.capability) return TUTORIAL_META[post.slug].capability;
  const tags = new Set(post.tags);
  if (tags.has('cli') && tags.has('integration')) return 'CLI, Tool Hub, and project backend';
  if (tags.has('cli')) return 'CLI and project key';
  if (tags.has('gateway') && tags.has('models')) return 'Model Gateway and routing';
  if (tags.has('gateway')) return 'Model Gateway';
  if (tags.has('integration')) return 'Vectoree project backend';
  return 'Vectoree';
}

function outcomeFor(post) {
  if (TUTORIAL_META[post.slug]?.outcome) return TUTORIAL_META[post.slug].outcome;
  return post.description || post.title;
}

function orderedTutorials(posts) {
  const tutorials = posts.filter(isFollowAlong);
  const rank = new Map(TUTORIAL_ORDER.map((slug, index) => [slug, index]));
  return tutorials.sort((a, b) => {
    const aRank = rank.has(a.slug) ? rank.get(a.slug) : Number.POSITIVE_INFINITY;
    const bRank = rank.has(b.slug) ? rank.get(b.slug) : Number.POSITIVE_INFINITY;
    if (aRank !== bRank) return aRank - bRank;
    if (a.pubDate !== b.pubDate) return b.pubDate.localeCompare(a.pubDate);
    return a.title.localeCompare(b.title);
  });
}

function renderPostCount(posts, tutorials) {
  const postLabel = posts.length === 1 ? 'post' : 'posts';
  const tutorialLabel = tutorials.length === 1 ? 'tutorial' : 'tutorials';
  return [
    `**${posts.length} published ${postLabel}**, including **${tutorials.length} follow-along ${tutorialLabel}**.`,
    `Follow new essays with the [RSS feed](${SITE}/rss.xml).`,
    'Typo fixes and post proposals: [CONTRIBUTING.md](CONTRIBUTING.md).',
  ].join(' ');
}

function renderTutorialsTable(tutorials) {
  const rows = [
    '| # | Tutorial | Vectoree capability | After you finish |',
    '| --- | --- | --- | --- |',
  ];

  tutorials.forEach((post, index) => {
    const href = `${SITE}/posts/${post.slug}/`;
    rows.push(
      `| ${index + 1} | [${escapeCell(post.title)}](${href}) | ${escapeCell(capabilityFor(post))} | ${escapeCell(outcomeFor(post))} |`,
    );
  });

  return rows.join('\n');
}

function replaceBlock(source, start, end, inner) {
  const startIndex = source.indexOf(start);
  const endIndex = source.indexOf(end);
  if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
    throw new Error(`README.md is missing the ${start} / ${end} block.`);
  }
  return `${source.slice(0, startIndex)}${start}\n${inner}\n${end}${source.slice(endIndex + end.length)}`;
}

function renderReadme(current) {
  const posts = loadPosts();
  const tutorials = orderedTutorials(posts);
  let next = replaceBlock(current, POST_COUNT_START, POST_COUNT_END, renderPostCount(posts, tutorials));
  next = replaceBlock(next, TABLE_START, TABLE_END, renderTutorialsTable(tutorials));
  return next.endsWith('\n') ? next : `${next}\n`;
}

function main() {
  const check = process.argv.includes('--check');
  const current = fs.readFileSync(README_PATH, 'utf8');
  const next = renderReadme(current);

  if (current === next) {
    if (!check) console.log('README.md is already in sync.');
    return;
  }

  if (check) {
    console.error('README.md is out of sync with src/content/docs/posts. Run: node scripts/sync-readme.mjs');
    process.exit(1);
  }

  fs.writeFileSync(README_PATH, next);
  console.log('Updated README.md from published posts.');
}

main();
