// ==UserScript==
// @id             recent-portals-example
// @name           IITC plugin: Recent portals (example)
// @category       Info
// @version        1.0.0
// @namespace      https://example.com/iitc-prime-docs
// @description    Keeps a list of the portals you looked at. Example from the IITC Prime docs.
// @match          https://intel.ingress.com/*
// @match          https://intel-x.ingress.com/*
// @grant          none
// ==/UserScript==

function wrapper(plugin_info) {
  if (typeof window.plugin !== 'function') window.plugin = function () {};

  const PANE = 'plugin-recent-portals';
  const STORAGE_KEY = 'plugin-recent-portals';
  const MAX_ENTRIES = 50;

  const self = (window.plugin.recentPortals = {});
  self.portals = [];

  // --- Storage ---

  self.load = function () {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(stored)) self.portals = stored;
    } catch (error) {
      console.warn('Recent portals: stored list is damaged, starting empty', error);
    }
  };

  self.save = function () {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(self.portals));
  };

  // --- Collecting portals ---

  self.onPortalDetailLoaded = function ({ guid, success, details }) {
    if (!success) return;
    const entry = { guid, title: details.title, lat: details.latE6 / 1e6, lng: details.lngE6 / 1e6 };
    self.portals = [entry, ...self.portals.filter((p) => p.guid !== guid)].slice(0, MAX_ENTRIES);
    self.save();
  };

  // --- Interface ---

  self.openPortal = function (portal) {
    if (window.useAppPanes()) window.show('map');
    IITC.portal.zoomToAndShow(portal.guid, [portal.lat, portal.lng]);
  };

  self.asText = () => self.portals.map((p) => `${p.title}: ${p.lat},${p.lng}`).join('\n');

  self.createContent = function () {
    const content = document.createElement('div');

    const addButton = (label, action) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.addEventListener('click', action);
      content.append(button);
    };
    if (window.app?.shareString) {
      addButton('Share', () => window.app.shareString(self.asText()));
    }
    addButton('Save file', () => {
      window.saveFile(JSON.stringify(self.portals), 'recent-portals.json', 'application/json');
    });

    for (const portal of self.portals) {
      const link = document.createElement('a');
      link.textContent = portal.title;
      link.addEventListener('click', () => self.openPortal(portal));
      content.append(link);
    }
    if (!self.portals.length) content.append('Select a portal on the map first.');
    return content;
  };

  self.showDialog = function () {
    window.dialog({
      id: 'recent-portals',
      title: 'Recent portals',
      html: self.createContent(),
      dialogClass: 'recent-portals',
    });
  };

  self.onPaneChanged = function (pane) {
    document.getElementById('recent-portals-pane')?.remove();
    if (pane !== PANE) return;
    const view = self.createContent();
    view.id = 'recent-portals-pane';
    view.className = 'recent-portals';
    document.body.append(view);
  };

  self.addStyles = function () {
    const style = document.createElement('style');
    style.textContent = `
      .recent-portals button { min-height: 44px; margin: 0 8px 8px 0; padding: 0 16px; }
      .recent-portals a { display: block; padding: 12px 0; border-top: 1px solid #20a8b1; }
      #recent-portals-pane {
        position: absolute;
        inset: 0;
        overflow: auto;
        box-sizing: border-box;
        padding:
          calc(var(--safe-area-inset-top, 0px) + 8px)
          calc(var(--safe-area-inset-right, 0px) + 8px)
          calc(var(--safe-area-inset-bottom, 0px) + 8px)
          calc(var(--safe-area-inset-left, 0px) + 8px);
      }`;
    document.head.append(style);
  };

  // --- Start ---

  function setup() {
    self.load();
    self.addStyles();
    window.addHook('portalDetailLoaded', self.onPortalDetailLoaded);

    if (window.useAppPanes()) {
      window.app.addPane(PANE, 'Recent portals', 'history');
      window.addHook('paneChanged', self.onPaneChanged);
    } else {
      IITC.toolbox.addButton({ label: 'Recent portals', action: self.showDialog });
    }
  }

  setup.info = plugin_info;
  if (!window.bootPlugins) window.bootPlugins = [];
  window.bootPlugins.push(setup);
  if (window.iitcLoaded) setup();
}

const info = {};
if (typeof GM_info !== 'undefined' && GM_info?.script) {
  const { version, name, description } = GM_info.script;
  info.script = { version, name, description };
}
const script = document.createElement('script');
script.append(`(${wrapper})(${JSON.stringify(info)});`);
(document.body || document.head || document.documentElement).append(script);
