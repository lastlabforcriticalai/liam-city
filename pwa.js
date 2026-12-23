(() => {
  'use strict';
  const version = '1.0.0-rc.55';
  const panel = document.createElement('div');
  panel.className = 'pwa-tools';
  panel.innerHTML = '<span id="pwaStatus" role="status">Preparando juego sin conexión…</span>' +
    '<button type="button" id="pwaInstall" hidden>Instalar Liam City</button>' +
    '<button type="button" id="pwaUpdate">Buscar actualización</button>';
  const footer = document.querySelector('#startScreen .liam-brand-credit');
  (footer?.parentNode || document.body).append(panel);
  const status = panel.querySelector('#pwaStatus');
  const install = panel.querySelector('#pwaInstall');
  const update = panel.querySelector('#pwaUpdate');
  let prompt = null, registration = null, ready = false;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const buildLabel = version.replace(/^.*-rc\./, 'RC');
  function refresh() {
    status.textContent = ready ? buildLabel + ' · ' + (navigator.onLine ? 'Lista para jugar sin conexión' : 'Jugando sin conexión') :
      buildLabel + ' · Preparando juego sin conexión…';
    if (ios && !standalone()) status.textContent += ' · Para instalar: Compartir → Añadir a pantalla de inicio.';
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); prompt = event; install.hidden = standalone();
  });
  install.addEventListener('click', async () => {
    if (!prompt) return;
    const current = prompt; prompt = null; install.hidden = true;
    await current.prompt(); await current.userChoice;
  });
  window.addEventListener('appinstalled', () => {prompt = null; install.hidden = true;});
  window.addEventListener('online', refresh);
  window.addEventListener('offline', refresh);
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    status.textContent = 'Para instalar y jugar sin conexión, abrí Liam City desde su dirección web HTTPS.';
    return;
  }
  function showUpdate() {
    // During the first installation the worker may briefly be "waiting".
    update.hidden = false;
    update.textContent = registration?.waiting?.state === 'installed' ? 'Actualizar y reiniciar' : 'Buscar actualización';
  }
  async function confirmOfflineReady() {
    const current = await navigator.serviceWorker.ready;
    const worker = current.active;
    if (worker && worker.state !== 'activated') await new Promise(resolve => {
      worker.addEventListener('statechange', function changed() {
        if (worker.state === 'activated') {worker.removeEventListener('statechange', changed); resolve();}
      });
    });
    ready = true; refresh(); showUpdate();
  }
  update.addEventListener('click', async () => {
    if (update.disabled) return;
    if (!registration) {status.textContent = buildLabel + ' · Preparando actualizador…'; return;}
    if (!registration.waiting) {
      update.disabled = true;
      try {await registration.update(); const worker=registration.installing; if(worker && !['installed','activated','redundant'].includes(worker.state)) await new Promise(resolve=>{const done=()=>{if(['installed','activated','redundant'].includes(worker.state)){worker.removeEventListener('statechange',done);resolve();}};worker.addEventListener('statechange',done);done();});}
      catch(error){status.textContent=buildLabel+' · No se pudo buscar la actualización. Revisá tu conexión.';return;}
      finally {update.disabled=false;showUpdate();}
      if(!registration.waiting){status.textContent=buildLabel+' · No hay una actualización pendiente.';return;}
    }
    const candidate = registration.waiting;
    if (!candidate) return;
    if (!confirm('La nueva versión está lista. Se reiniciará esta pestaña de Liam City. Guardá o exportá tu ciudad antes de continuar. ¿Actualizar ahora?')) return;
    // This control is on the start screen. Existing game saves remain untouched.
    // Follow the specific worker we approved. controllerchange can arrive
    // before activation finishes or the registration reflects its new worker.
    update.disabled = true;
    function finish() {
      if (!['activated', 'redundant'].includes(candidate.state)) return;
      candidate.removeEventListener('statechange', finish);
      if (candidate.state === 'activated') { location.reload(); return; }
      update.disabled = false;
      showUpdate();
      status.textContent = buildLabel + ' · La actualización se interrumpió. Tu partida se conserva.';
    }
    candidate.addEventListener('statechange', finish);
    candidate.postMessage({type:'ACTIVATE_UPDATE'});
    finish();
  });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!update.disabled) confirmOfflineReady().catch(() => {});
  });
  async function register() {
    try {
      const returning = !!navigator.serviceWorker.controller;
      registration = await navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'});
      showUpdate();
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {if (worker.state === 'installed') showUpdate();});
      });
      await confirmOfflineReady();
      if (returning && navigator.onLine && !registration.waiting && !registration.installing) registration.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
      });
    } catch (error) {
      status.textContent = buildLabel + ' · El juego está disponible; no se pudo preparar el uso sin conexión. Volvé a abrirlo con conexión.';
      console.warn('Liam City PWA:', error);
    }
  }
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, {once:true});
  window.__liamPWA = Object.freeze({version, getState:() => ({version,ready,waiting:!!registration?.waiting,standalone:standalone()})});
})();
