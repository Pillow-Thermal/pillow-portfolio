import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const USERNAME = process.env.GITHUB_USERNAME || 'Pillow-Thermal';
const TOKEN =
  process.env.GITHUB_TOKEN ||
  (() => {
    try {
      return fs
        .readFileSync(path.join(os.homedir(), '.dsh', 'secrets', 'github-token'), 'utf8')
        .trim();
    } catch {
      return '';
    }
  })();

const OUT = path.join(process.cwd(), 'src', 'data', 'github.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'pillow-portfolio-build',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

function fallback() {
  try {
    return JSON.parse(fs.readFileSync(OUT, 'utf8'));
  } catch {
    return {
      username: USERNAME,
      profile: {
        name: '',
        bio: '',
        public_repos: 0,
        followers: 0,
        following: 0,
        avatar_url: `https://github.com/${USERNAME}.png`,
        html_url: `https://github.com/${USERNAME}`,
      },
      repos: [],
      fetched_at: null,
    };
  }
}

async function main() {
  let user;
  let repos;
  try {
    [user, repos] = await Promise.all([
      get(`https://api.github.com/users/${encodeURIComponent(USERNAME)}`),
      get(
        `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=pushed`,
      ),
    ]);
  } catch (error) {
    console.warn(`[github] sync skipped: ${error.message}`);
    console.warn('[github] keeping the last known snapshot.');
    return;
  }

  const clean = (Array.isArray(repos) ? repos : [])
    .filter((repo) => !repo.fork && !repo.archived)
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .map((repo) => ({
      name: repo.name,
      description: repo.description || '',
      html_url: repo.html_url,
      homepage: repo.homepage || '',
      language: repo.language || '',
      stargazers_count: repo.stargazers_count || 0,
      forks_count: repo.forks_count || 0,
      updated_at: repo.pushed_at || repo.updated_at,
      topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
    }));

  const data = {
    username: user.login,
    profile: {
      name: user.name || '',
      bio: user.bio || '',
      public_repos: user.public_repos || 0,
      followers: user.followers || 0,
      following: user.following || 0,
      avatar_url: user.avatar_url,
      html_url: user.html_url,
    },
    repos: clean,
    fetched_at: new Date().toISOString(),
  };

  fs.writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`[github] synced ${clean.length} public repositories for ${user.login}.`);
}

main().catch((error) => {
  console.warn(`[github] unexpected error: ${error.message}`);
  console.warn('[github] keeping the last known snapshot.');
});
