(async function () {
  const repo = 'zhaowenpeng/zhaowenpeng.github.io';
  const endpoints = [
    'https://raw.githubusercontent.com/' + repo + '/refs/heads/visitor-data/count.json',
    'https://api.github.com/repos/' + repo + '/contents/count.json?ref=visitor-data'
  ];
  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/vnd.github.raw+json' },
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(6000)
      });
      if (!response.ok) continue;
      const {visitors, countries} = await response.json();
      if (![visitors, countries].every(n => Number.isSafeInteger(n) && n > 0)) continue;
      document.getElementById('visitor-count').textContent = String(visitors).padStart(7, '0');
      document.getElementById('visitor-label').textContent =
        (visitors === 1 ? 'Visitor' : 'Visitors') + ' · ' + countries +
        (countries === 1 ? ' country or region' : ' countries and regions');
      return;
    } catch {
      // Leave the direct link available if both data sources are unreachable.
    }
  }
})();
