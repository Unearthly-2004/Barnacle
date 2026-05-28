export const QUERIES = {
  allRepos: (username: string) =>
    `SELECT name, language, updated_at, open_issues_count, private, archived, fork
     FROM github.user_repos
     WHERE owner__login = '${username}'
     ORDER BY updated_at DESC`,

  allReposDetailed: (username: string) =>
    `SELECT name, language, updated_at, open_issues_count, private, archived, fork,
            stargazers_count, forks_count, description
     FROM github.user_repos
     WHERE owner__login = '${username}'
     ORDER BY updated_at DESC`,

  workflows: (owner: string, repo: string) =>
    `SELECT id, name, path, state
     FROM github.workflows
     WHERE owner = '${owner}' AND repo = '${repo}'`,

  openIssues: (owner: string, repo: string) =>
    `SELECT number, title, state, created_at, user__login
     FROM github.issues
     WHERE owner = '${owner}' AND repo = '${repo}' AND state = 'open'
     ORDER BY created_at ASC
     LIMIT 10`,

  recentCommits: (owner: string, repo: string) =>
    `SELECT commit__author__name, commit__message, commit__author__date
     FROM github.commits
     WHERE owner = '${owner}' AND repo = '${repo}'
     ORDER BY commit__author__date DESC
     LIMIT 5`,

  repoLanguages: (username: string) =>
    `SELECT language, COUNT(*) as count
     FROM github.user_repos
     WHERE owner__login = '${username}' AND language IS NOT NULL AND language != ''
     GROUP BY language
     ORDER BY count DESC`,

  staleRepos: (username: string) =>
    `SELECT name, language, updated_at, open_issues_count, private, archived, fork
     FROM github.user_repos
     WHERE owner__login = '${username}'
     ORDER BY updated_at ASC
     LIMIT 20`,
}
