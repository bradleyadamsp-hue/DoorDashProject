// Countdown: time until 7 days from now
(function () {
  const el = document.getElementById('countdown');
  function fmt(n) { return String(n).padStart(2, '0'); }
  function tick() {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7, 0, 0, 0);
    const diff = target - now;
    if (diff <= 0) { el.textContent = 'Ended'; return; }
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const m = Math.floor((diff % (1000*60*60)) / (1000*60));
    const s = Math.floor((diff % (1000*60)) / 1000);
    el.textContent = `Ends in — ${d}d ${fmt(h)}h:${fmt(m)}m:${fmt(s)}s`;
  }
  setInterval(tick, 1000); tick();
})();

// Demo-only: disable real uploads/submissions
document.getElementById('uploadForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Demo only: file not uploaded.');
});
