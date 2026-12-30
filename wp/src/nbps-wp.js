/* =========================================================================
   NaviBuTech Print Studio — WordPress bootstrap
   -------------------------------------------------------------------------
   Mounts the markup, swaps localStorage for the REST API, and starts the
   surface WordPress asked for. This is the only file that knows WordPress
   exists; everything above it is the same code that runs standalone.
   ========================================================================= */
(function () {
  'use strict';

  var BOOT = window.NBPS_BOOT;
  if (!BOOT || !window.NBPS || !window.NBPS.StudioConfig) return;

  var SC = window.NBPS.StudioConfig;
  var DRAFT = SC.KEYS.DRAFT_KEY;
  var LIVE = SC.KEYS.LIVE_KEY;

  /* ------------------------------------------------------------- transport */
  function api(path, opts) {
    opts = opts || {};
    return fetch(BOOT.root + path, {
      method: opts.method || 'GET',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': BOOT.nonce },
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('REST ' + r.status);
      return r.json();
    });
  }

  /* Writes are debounced so dragging a slider does not become 40 requests. */
  var pending = {}, timer = null;
  function flush() {
    timer = null;
    Object.keys(pending).forEach(function (which) {
      var config = pending[which];
      delete pending[which];
      api('config', { method: 'POST', body: { which: which, config: config } })
        .catch(function (e) { console.warn('[Print Studio] save failed', e); });
    });
  }

  var restBackend = {
    name: 'wp-rest',
    read: function () { return null; },              // everything comes from hydrate()
    write: function (key, value) {
      if (!BOOT.canAdmin) return;                    // customers never write settings
      pending[key === LIVE ? 'published' : 'draft'] = value;
      if (!timer) timer = setTimeout(flush, 400);
    },
    hydrate: function () {
      return api('config').then(function (data) {
        SC.primeCache(data.draft || null, data.published || null);
      }).catch(function (e) {
        console.warn('[Print Studio] could not load settings', e);
        SC.primeCache(null, null);
      });
    }
  };

  /* --------------------------------------------------- real WordPress users */
  function loadUsers() {
    if (!BOOT.canAdmin) return Promise.resolve();
    return api('users').then(function (users) {
      if (!users || !users.length) return;
      var draft = SC.getDraft();
      draft.users = users;
      if (!users.some(function (u) { return u.id === draft.currentUserId; })) {
        draft.currentUserId = BOOT.user.id;
      }
      SC.replaceDraft(draft);
    }).catch(function () { /* keep the seeded demo accounts */ });
  }

  /* ------------------------------------------------------------------ mount */
  /* nbps-markup.js already injected the markup — it has to, because the app
     bundle reads DOM nodes at the top level. This just confirms it worked. */
  function mount(id, html) {
    var root = document.getElementById(id);
    if (!root) return null;
    if (!root.innerHTML.trim()) root.innerHTML = html;
    return root;
  }

  /* Customers see the published settings; nothing else propagates to them
     automatically, so poll gently for a change the shop makes while they work. */
  function watchPublished() {
    var last = JSON.stringify(SC.getPublished());
    setInterval(function () {
      api('config').then(function (data) {
        var now = JSON.stringify(data.published || null);
        if (now === last) return;
        last = now;
        SC.primeCache(undefined, data.published || null);
        SC.broadcast({ type: 'published', config: data.published });
      }).catch(function () {});
    }, 20000);
  }

  /* Mount, fetch, then boot — in that order, so the app never renders against
     an empty container or stale settings. The bundles do not auto-boot when
     NBPS_BOOT is present; they hand us an entry point instead. */
  function start() {
    var isAdmin = BOOT.surface === 'admin';

    /* The app asks for these by name rather than assuming sibling files. */
    if (BOOT.studioUrl) window.NBPS_STUDIO_URL = BOOT.studioUrl;
    if (BOOT.adminUrl) window.NBPS_ADMIN_URL = BOOT.adminUrl;
    if (!mount(isAdmin ? 'nbps-admin-root' : 'nbps-studio-root',
               isAdmin ? window.NBPS_MARKUP.admin : window.NBPS_MARKUP.studio)) {
      return;
    }

    SC.setBackend(restBackend)
      .then(function () { return isAdmin ? loadUsers() : null; })
      .then(function () {
        if (isAdmin) {
          if (window.NBPS.bootAdmin) window.NBPS.bootAdmin();
          return;
        }
        if (BOOT.product) window.NBPS_START_PRODUCT = BOOT.product;
        if (window.NBPS.bootStudio) window.NBPS.bootStudio();
        if (window.NBPS.bootStudioConfig) setTimeout(window.NBPS.bootStudioConfig, 40);
        watchPublished();
      })
      .catch(function (e) { console.error('[Print Studio] failed to start', e); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
