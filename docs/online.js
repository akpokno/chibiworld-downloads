(() => {
  const panel = document.querySelector('#population');
  if (!panel) return;
  const label = panel.querySelector('strong');
  let busy = false;
  async function refresh() {
    if (busy || document.hidden) return;
    busy = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch('https://176.9.0.217/online.json', {cache:'no-store', credentials:'omit', signal:controller.signal});
      if (!response.ok) throw Error();
      const {online, at} = await response.json();
      const now = Date.parse(response.headers.get('Date')) || Date.now();
      if (!Number.isSafeInteger(online) || online < 0 || !Number.isInteger(at) || Math.abs(now - at*1000) > 35000) throw Error();
      label.textContent = online.toLocaleString('en-US');
      panel.classList.add('live');
    } catch {
      label.textContent = '—';
      panel.classList.remove('live');
    } finally {
      clearTimeout(timeout);
      busy = false;
    }
  }
  refresh();
  setInterval(refresh, 15000);
  document.addEventListener('visibilitychange', refresh);
})();
