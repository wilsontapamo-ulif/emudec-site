(function () {
  const loader = document.querySelector('#brandLoader');
  if (!loader) return;
  const finish = () => { loader.classList.add('loader-done'); window.setTimeout(() => loader.remove(), 420); };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { loader.remove(); return; }
  if (document.readyState === 'complete') window.setTimeout(finish, 1050);
  else window.addEventListener('load', () => window.setTimeout(finish, 850), {once:true});
})();
