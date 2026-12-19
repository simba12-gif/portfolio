const githubUser = 'simba12-gif'
const leetcodeUser = 'harshita404'

async function request(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error('Profile unavailable')
  return response.json()
}

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid profile count')
  return value
}

async function github() {
  const names = []
  for (let page = 1; ; page++) {
    const repos = await request('https://api.github.com/users/' + githubUser + '/repos?type=owner&per_page=100&page=' + page)
    if (!Array.isArray(repos) || repos.some(r => r.owner?.login !== githubUser || r.private || !r.name)) {
      throw new Error('Unexpected GitHub repositories')
    }
    names.push(...repos.map(repo => repo.name))
    if (repos.length < 100) break
  }
  return { repos: names.length, names }
}

async function leetcode() {
  const result = await request('https://leetcode.com/graphql/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com/u/' + leetcodeUser + '/' },
    body: JSON.stringify({
      query: 'query Stats($user: String!) { matchedUser(username: $user) { username submitStatsGlobal { acSubmissionNum { difficulty count } } } }',
      variables: { user: leetcodeUser },
    }),
  })
  const profile = result.data?.matchedUser
  if (profile?.username !== leetcodeUser) throw new Error('Unexpected LeetCode profile')
  const rows = profile.submitStatsGlobal.acSubmissionNum
  const [solved, easy, medium, hard] = ['All', 'Easy', 'Medium', 'Hard'].map(
    level => count(rows.find(row => row.difficulty === level)?.count),
  )
  if (solved !== easy + medium + hard) throw new Error('Incomplete LeetCode stats')
  return { solved, easy, medium, hard }
}

// Share requests across tabs and keep each provider's last successful result.
function cached(load) {
  let last, pending, expires = 0
  return () => {
    if (Date.now() >= expires) {
      expires = Date.now() + 65000
      pending = load().then(stats => {
        last = { ...stats, checkedAt: Date.now() }
        return last
      }).catch(() => last)
    }
    return pending
  }
}

const getGithub = cached(github)
const getLeetcode = cached(leetcode)

export default async function stats(req, res) {
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' })
    return res.end()
  }
  const [github, leetcode] = await Promise.all([getGithub(), getLeetcode()])
  res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify({ github, leetcode }))
}
