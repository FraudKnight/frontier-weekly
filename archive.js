// 仅登记审核通过的期次，按新到旧排列。
const archive = {ai: [], github: []}
const section = document.body.dataset.section
const directory = section ? '../' : ''
const homepage = location.protocol === 'file:' ? directory + '../personal-pages/index.html' : 'https://fraudknight.github.io/'
document.querySelectorAll('[data-home]').forEach(link => link.href = homepage)
if (section) {
  const list = document.querySelector('#issues')
  for (const issue of archive[section]) {
    const link = document.createElement('a')
    link.className = 'cover'
    link.href = issue.slug + '/index.html'
    link.textContent = issue.date + '　' + issue.title + ' ↗'
    list.append(link)
  }
  document.querySelector('#empty').hidden = archive[section].length > 0
}
