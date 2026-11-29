(() => {
  const palettes=['violet','ocean','forest','sunset'];let setting={palette:'violet',mode:'dark'};
  try{setting={...setting,...JSON.parse(localStorage.getItem('learnsphere-theme')||'{}')}}catch{}
  if(!palettes.includes(setting.palette))setting.palette='violet';if(!['dark','light'].includes(setting.mode))setting.mode='dark';
  function apply(){document.documentElement.dataset.palette=setting.palette;document.documentElement.dataset.mode=setting.mode;document.querySelectorAll('[data-palette]').forEach(s=>s.value=setting.palette);document.querySelectorAll('[data-mode-toggle]').forEach(b=>{b.textContent=setting.mode==='dark'?'☀ Light':'☾ Dark';b.setAttribute('aria-pressed',String(setting.mode==='light'))})}
  document.addEventListener('change',e=>{if(e.target.matches('[data-palette]')){setting.palette=e.target.value;localStorage.setItem('learnsphere-theme',JSON.stringify(setting));apply()}});
  document.addEventListener('click',e=>{if(e.target.closest('[data-mode-toggle]')){setting.mode=setting.mode==='dark'?'light':'dark';localStorage.setItem('learnsphere-theme',JSON.stringify(setting));apply()}});apply();
})();
