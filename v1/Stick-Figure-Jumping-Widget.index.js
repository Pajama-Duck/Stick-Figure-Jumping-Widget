// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"3dtlh":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "4b8ea06834df32e0";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"gH3Lb":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
var _color = require("./Color");
var _colorDefault = parcelHelpers.interopDefault(_color);
var _layer = require("./Layer");
var _layerDefault = parcelHelpers.interopDefault(_layer);
var _renderer = require("./Renderer");
var _rendererDefault = parcelHelpers.interopDefault(_renderer);
var _tile = require("./Tile");
var _tileDefault = parcelHelpers.interopDefault(_tile);
var _vector = require("./Vector");
var _vectorDefault = parcelHelpers.interopDefault(_vector);
var _platform = require("./Game-Components/Platform");
var _platformDefault = parcelHelpers.interopDefault(_platform);
var _textBox = require("./Game-Components/TextBox");
var _textBoxDefault = parcelHelpers.interopDefault(_textBox);
var _button = require("./Game-Components/Button");
var _buttonDefault = parcelHelpers.interopDefault(_button);
const WIDTH = 40;
const HEIGHT = 30;
var gameRunning = false;
var gravityActive = true;
var isTouchingGround = true;
var score_ones = 0;
var score_tens = 0;
var score_hundreds = 0;
//all layers
const layers = {
    background: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, HEIGHT)
    }),
    platforms: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, HEIGHT)
    }),
    actor: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, HEIGHT)
    }),
    scoreboard: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, 3)
    }),
    pauseScreen: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, HEIGHT)
    }),
    gameOver: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, HEIGHT)
    }),
    titleScreen: new (0, _layerDefault.default)({
        size: new (0, _vectorDefault.default)(WIDTH, HEIGHT)
    })
};
/*******************************************************************************************************
 *                                      Layer Elements                                                 *
 *******************************************************************************************************/ //start screen layer elements
const blankScreen = Array.from({
    length: WIDTH * HEIGHT
}, (_, i)=>{
    const x = i % WIDTH;
    const y = Math.floor(i / WIDTH);
    return new (0, _tileDefault.default)({
        char: ' ',
        pos: new (0, _vectorDefault.default)(x, y),
        background: new (0, _colorDefault.default)(0, 0, 0, 255)
    });
});
const title = new (0, _textBoxDefault.default)("Platform Jumper", new (0, _vectorDefault.default)(WIDTH / 2 - 8, HEIGHT / 2));
const startButton = new (0, _buttonDefault.default)(11, 3, new (0, _vectorDefault.default)(WIDTH / 2 - 6, HEIGHT / 2 + 2), "Start");
//game layer elements
const player = new (0, _tileDefault.default)({
    background: new (0, _colorDefault.default)(0, 0, 0, 0),
    char: '',
    color: new (0, _colorDefault.default)(255, 0, 0),
    isVisible: true,
    pos: new (0, _vectorDefault.default)(WIDTH / 2, HEIGHT - 1)
});
const playerBodyStanding = Array.from({
    length: 9
}, (_, i)=>{
    var key = "";
    var x = player.pos.x;
    var y = player.pos.y;
    if (i == 0 || i == 1 || i == 2) {
        x = player.pos.x - 1 + i;
        y = player.pos.y - 2;
        if (i == 1) key = "0";
        else key = "";
    } else if (i == 3 || i == 4 || i == 5) {
        x = player.pos.x - 4 + i;
        y = player.pos.y - 1;
        if (i == 3) key = "/";
        else if (i == 4) key = "|";
        else if (i == 5) key = "\\";
    } else if (i == 6 || i == 7 || i == 8) {
        x = player.pos.x - 7 + i;
        y = player.pos.y;
        if (i == 6 || i == 8) key = "L";
        else key = "";
    }
    return new (0, _tileDefault.default)({
        char: key,
        pos: new (0, _vectorDefault.default)(x, y),
        color: new (0, _colorDefault.default)(255, 0, 0),
        isVisible: true,
        background: new (0, _colorDefault.default)(0, 0, 0, 0)
    });
});
//score and pause layer elements
var scoreboard = Array.from({
    length: 3
}, (_, i)=>{
    const x = i;
    const y = 1;
    return new (0, _tileDefault.default)({
        char: '0',
        pos: new (0, _vectorDefault.default)(x, y)
    });
});
const pause_button = new (0, _buttonDefault.default)(4, 3, new (0, _vectorDefault.default)(WIDTH - 4, 0), "||");
const pause_text = new (0, _textBoxDefault.default)("You have Paused the Game", new (0, _vectorDefault.default)(WIDTH / 2 - 12, HEIGHT / 2 - 2));
const resume_psa = new (0, _textBoxDefault.default)("Press the down arrow to resume", new (0, _vectorDefault.default)(WIDTH / 2 - 15, HEIGHT / 2 + 2));
// game end elements
const endBackground = Array.from({
    length: WIDTH * HEIGHT
}, (_, i)=>{
    const x = i % WIDTH;
    const y = Math.floor(i / WIDTH);
    return new (0, _tileDefault.default)({
        char: ' ',
        pos: new (0, _vectorDefault.default)(x, y),
        color: new (0, _colorDefault.default)(0, 0, 0, 1)
    });
});
var endText = new (0, _textBoxDefault.default)("Game Over", new (0, _vectorDefault.default)(WIDTH / 2 - 4, HEIGHT / 2 - 2));
var scoreText = new (0, _textBoxDefault.default)("Score: 000", new (0, _vectorDefault.default)(WIDTH / 2 - 5, HEIGHT / 2 + 2));
var restart = new (0, _buttonDefault.default)(9, 3, new (0, _vectorDefault.default)(WIDTH / 2 - 4, HEIGHT / 2 + 4), "Restart");
// background elements 
const backgroundTiles = Array.from({
    length: WIDTH * HEIGHT
}, (_, i)=>{
    const x = i % WIDTH;
    const y = Math.floor(i / WIDTH);
    return new (0, _tileDefault.default)({
        char: '.',
        pos: new (0, _vectorDefault.default)(x, y),
        color: new (0, _colorDefault.default)(255, 255, 255, 0.3)
    });
});
var platform = Array.from({
    length: HEIGHT / 3
}, (_, i)=>{
    return new (0, _platformDefault.default)(Math.floor(Math.random() * (WIDTH - 4)), HEIGHT - 1 - 3 * i);
});
/*******************************************************************************************************
 *                                       Layer Rendering                                               *
 *******************************************************************************************************/ //add layers to the renderer
const renderer = new (0, _rendererDefault.default)();
renderer.setSize(20);
renderer.addLayer('background', layers.background);
renderer.addLayer('platforms', layers.platforms);
renderer.addLayer('actor', layers.actor);
renderer.addLayer('scoreboard', layers.scoreboard);
renderer.addLayer('title', layers.titleScreen);
//adds a weird effect to the background but I don't need that
/*renderer.onBeforeDraw(() => {
  layers.background.operations.forEach(op => {
    const newAlpha = (Math.sin(op.pos.x / op.pos.y + 5) + 1) / 2;
    op.color.a = newAlpha;
  })
}) */ var draw = ()=>{
    backgroundTiles.forEach((tile)=>layers.background.draw(tile));
    layers.actor.draw(player);
    playerBodyStanding.forEach((tile)=>layers.actor.draw(tile));
    platform.forEach((Platform)=>Platform.tiles.forEach((tile)=>layers.platforms.draw(tile)));
    scoreboard.forEach((tile)=>layers.scoreboard.draw(tile));
    pause_button.tiles.forEach((tile)=>layers.scoreboard.draw(tile));
    blankScreen.forEach((tile)=>layers.titleScreen.draw(tile));
    title.tiles.forEach((tile)=>layers.titleScreen.draw(tile));
    pause_text.tiles.forEach((tile)=>layers.pauseScreen.draw(tile));
    resume_psa.tiles.forEach((tile)=>layers.pauseScreen.draw(tile));
    startButton.tiles.forEach((tile)=>layers.titleScreen.draw(tile));
    endBackground.forEach((tile)=>layers.gameOver.draw(tile));
    endText.tiles.forEach((tile)=>layers.gameOver.draw(tile));
    scoreText.tiles.forEach((tile)=>layers.gameOver.draw(tile));
    restart.tiles.forEach((tile)=>layers.gameOver.draw(tile));
    renderer.commit();
    requestAnimationFrame(draw);
};
draw();
//controls for character
/*******************************************************************************************************
 *                                              Events                                                 *
 *******************************************************************************************************/ //jumping game character movement
document.addEventListener('keydown', (e)=>{
    switch(e.key){
        case 'ArrowUp':
            if (isTouchingGround == true && gameRunning == true) {
                characterJumpAnimate;
                setTimeout(characterJump, 50);
                setTimeout(characterJump, 50);
                setTimeout(characterJump, 75);
                setTimeout(characterJump, 100);
                setTimeout(characterJump, 125);
                setTimeout(characterJump, 150);
                setTimeout(characterJump, 175);
                setTimeout(characterJump, 225);
                setTimeout(characterJump, 250);
            }
            break;
        case 'ArrowLeft':
            if (!(player.pos.x <= 1) && gameRunning == true) {
                player.pos.add(new (0, _vectorDefault.default)(-1, 0));
                playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(-1, 0)));
                if (playerOnPlatform() == false && player.pos.y < HEIGHT - 1) isTouchingGround = false;
            }
            break;
        case 'ArrowRight':
            if (!(player.pos.x >= WIDTH - 2) && gameRunning == true) {
                player.pos.add(new (0, _vectorDefault.default)(1, 0));
                playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(1, 0)));
                if (playerOnPlatform() == false && player.pos.y < HEIGHT - 1) isTouchingGround = false;
            }
            break;
    }
});
//disable scrolling with arrow keys while playing the game
function arrow_keys_handler(e) {
    if (gameRunning && [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        " ",
        "PageUp",
        "PageDown",
        "Home",
        "End"
    ].includes(e.key)) e.preventDefault();
}
document.addEventListener("keydown", arrow_keys_handler, false);
pause_button.addEvent(pauseGame);
startButton.addEvent(startGame);
/*******************************************************************************************************
 *                                      Miscellaneous Functions                                        *
 *******************************************************************************************************/ var fallingChar;
var fallingPlat;
//gravity ( character falls if not on ground or platform)
function characterFalls() {
    if (isTouchingGround == false && gameRunning == true && gravityActive == true) {
        player.pos.add(new (0, _vectorDefault.default)(0, 1));
        playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(0, 1)));
        if (player.pos.y >= HEIGHT) {
            gameOver(1);
            player.pos.y -= 1;
            playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(0, -1)));
        } else if (playerOnPlatform()) isTouchingGround = true;
    }
}
function platformsFall() {
    if (gameRunning == true) {
        if (playerOnPlatform() == true) {
            player.pos.add(new (0, _vectorDefault.default)(0, 1));
            playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(0, 1)));
        }
        platform.forEach((Platform)=>{
            Platform.tiles.forEach((tile)=>tile.pos.y += 1);
            if (Platform.tiles[1].pos.y >= HEIGHT) {
                Platform.tiles.forEach((tile)=>tile.pos.y = 0);
                Platform.tiles[0].pos.x = Math.floor(Math.random() * (WIDTH - 4));
                Platform.tiles[1].pos.x = Platform.tiles[0].pos.x + 1;
                Platform.tiles[2].pos.x = Platform.tiles[0].pos.x + 2;
                Platform.tiles[3].pos.x = Platform.tiles[0].pos.x + 3;
            }
        });
        ++score_ones;
        if (score_ones >= 10) {
            ++score_tens;
            score_ones = 0;
            if (score_tens >= 10) {
                ++score_hundreds;
                score_tens = 0;
                if (score_hundreds >= 10) gameRunning = false;
            }
            if (score_hundreds == 0 && score_tens == 5 && score_ones == 0) {
                clearInterval(fallingPlat);
                fallingPlat = setInterval(platformsFall, 750);
            }
            if (score_hundreds == 1 && score_tens == 0 && score_ones == 0) {
                clearInterval(fallingPlat);
                fallingPlat = setInterval(platformsFall, 500);
            }
        }
        if (score_hundreds == 9 && score_tens == 9 && score_ones == 9) gameOver(0);
        scoreboard[0].char = score_hundreds.toString();
        scoreboard[1].char = score_tens.toString();
        scoreboard[2].char = score_ones.toString();
    }
}
async function characterJumpAnimate() {
    playerBodyStanding[6].char = "7";
    playerBodyStanding[8].char = "7";
    await wait(100);
    playerBodyStanding[6].char = "|";
    playerBodyStanding[8].char = "|";
    player.pos.add(new (0, _vectorDefault.default)(0, -1));
    playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(0, -1)));
    return;
}
function characterJump() {
    playerBodyStanding[6].char = "7";
    playerBodyStanding[8].char = "7";
    player.pos.add(new (0, _vectorDefault.default)(0, -1));
    playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(0, -1)));
    isTouchingGround = false;
}
function playerOnPlatform() {
    var onAThing = false;
    platform.forEach((Platform)=>{
        if (player.pos.y == Platform.tiles[1].pos.y - 1 && (player.pos.x == Platform.tiles[0].pos.x || player.pos.x == Platform.tiles[1].pos.x || player.pos.x == Platform.tiles[2].pos.x || player.pos.x == Platform.tiles[3].pos.x)) {
            playerBodyStanding[6].char = "L";
            playerBodyStanding[8].char = "L";
            onAThing = true;
        } else if (player.pos.y == Platform.tiles[1].pos.y && (player.pos.x == Platform.tiles[0].pos.x || player.pos.x == Platform.tiles[1].pos.x || player.pos.x == Platform.tiles[2].pos.x || player.pos.x == Platform.tiles[3].pos.x)) {
            player.pos.add(new (0, _vectorDefault.default)(0, -1));
            playerBodyStanding.forEach((tile)=>tile.pos.add(new (0, _vectorDefault.default)(0, -1)));
            playerBodyStanding[6].char = "L";
            playerBodyStanding[8].char = "L";
            onAThing = true;
        }
    });
    return onAThing;
}
function wait(ms) {
    return new Promise((resolve)=>setTimeout(resolve, ms));
}
//event functions
function startGame() {
    renderer.removeLayer("title", layers.titleScreen);
    renderer.removeLayer("gameOver", layers.gameOver);
    player.pos.x = Math.floor(WIDTH / 2);
    player.pos.y = HEIGHT - 1;
    const standingChars = [
        "",
        "0",
        "",
        "/",
        "|",
        "\\",
        "L",
        "",
        "L"
    ];
    playerBodyStanding.forEach((tile, i)=>{
        tile.pos.x = player.pos.x - 1 + i % 3;
        tile.pos.y = player.pos.y - 2 + Math.floor(i / 3);
        tile.char = standingChars[i];
    });
    isTouchingGround = true;
    score_hundreds = 0;
    score_tens = 0;
    score_ones = 0;
    scoreboard.forEach((tile)=>tile.char = "0");
    fallingChar = setInterval(characterFalls, 200);
    fallingPlat = setInterval(platformsFall, 1000);
    document.addEventListener('keydown', listenForJump);
}
function listenForJump(j) {
    if (j.key == 'ArrowUp') runGame();
}
function listenForDown(j) {
    if (j.key == 'ArrowDown') {
        gameRunning = true;
        renderer.removeLayer("pauseScreen", layers.pauseScreen);
        document.removeEventListener('keydown', listenForJump);
    }
}
function runGame() {
    gameRunning = true;
    document.removeEventListener('keydown', listenForJump);
    //run the first jump
    characterJumpAnimate;
    setTimeout(characterJump, 50);
    setTimeout(characterJump, 50);
    setTimeout(characterJump, 75);
    setTimeout(characterJump, 100);
    setTimeout(characterJump, 125);
    setTimeout(characterJump, 150);
    setTimeout(characterJump, 175);
    setTimeout(characterJump, 225);
    setTimeout(characterJump, 250);
}
function pauseGame() {
    gameRunning = false;
    renderer.addLayer("pauseScreen", layers.pauseScreen);
    document.addEventListener('keydown', listenForDown);
}
function gameOver(winCon) {
    gameRunning = false;
    clearInterval(fallingPlat);
    clearInterval(fallingChar);
    renderer.addLayer("gameOver", layers.gameOver);
    restart.addEvent(startGame);
    scoreText.tiles[7].char = score_hundreds.toString();
    scoreText.tiles[8].char = score_tens.toString();
    scoreText.tiles[9].char = score_ones.toString();
    switch(winCon){
        case 0:
            endText = new (0, _textBoxDefault.default)(" You Win ", new (0, _vectorDefault.default)(WIDTH / 2 - 4, HEIGHT / 2 - 2));
            break;
        case 1:
            break;
    }
}
var winCondition = /*#__PURE__*/ function(winCondition) {
    winCondition[winCondition["win"] = 0] = "win";
    winCondition[winCondition["lose"] = 1] = "lose";
    return winCondition;
}(winCondition || {});
 /* Character Assets

  O        O         O        O        O
 /|\      /|\       /|\      /|\      /|\
_/\_      L_L       7 7      / \      | |


*/ 
},{"./Color":"1zgQj","./Layer":"ebtdm","./Renderer":"3rKoy","./Tile":"hUdUl","./Vector":"1idc1","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT","./Game-Components/Platform":"j46fB","./Game-Components/TextBox":"isB8M","./Game-Components/Button":"c0Lni"}],"1zgQj":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
class Color {
    constructor(r = 255, g = 255, b = 255, a = 1){
        this._r = r;
        this._g = g;
        this._b = b;
        this._a = a;
        //set something to css string just in case
        this.cssString = "(0,0,0,0)";
        this.makeCssString();
    }
    get r() {
        return this._r;
    }
    get g() {
        return this._g;
    }
    get b() {
        return this._b;
    }
    get a() {
        return this._a;
    }
    set r(value) {
        this._r = value;
        this.makeCssString();
    }
    set g(value) {
        this._g = value;
        this.makeCssString();
    }
    set b(value) {
        this._b = value;
        this.makeCssString();
    }
    set a(value) {
        this._a = value;
        this.makeCssString();
    }
    makeCssString() {
        this.cssString = `rgba(${this._r}, ${this._g}, ${this._b}, ${this._a})`;
    }
    toCssString() {
        return this.cssString;
    }
    clone() {
        return new Color(this._r, this._g, this._b, this._a);
    }
}
exports.default = Color;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"ebtdm":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _vector = require("./Vector");
var _vectorDefault = parcelHelpers.interopDefault(_vector);
const drawingOperation = (tile)=>({
        tile,
        char: tile.char,
        color: tile.color.clone(),
        background: tile.background.clone(),
        pos: tile.pos.clone(),
        isVisible: tile.isVisible
    });
class Layer {
    constructor(options){
        this.operations = [];
        this.opacity = options.opacity || 1;
        this.isVisible = options.isVisible || true;
        this.pos = options.pos || (0, _vectorDefault.default).Zero();
        this.size = options.size;
        this._z = options.z || 0;
    }
    get z() {
        return this._z;
    }
    draw(tile) {
        this.operations.push(drawingOperation(tile));
    }
    clear() {
        this.operations = [];
    }
}
exports.default = Layer;

},{"./Vector":"1idc1","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"1idc1":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
class Vector {
    constructor(x, y){
        this.x = x;
        this.y = y;
    }
    add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }
    clone() {
        return new Vector(this.x, this.y);
    }
    static add(v1, v2) {
        return v1.clone().add(v2);
    }
    static Zero() {
        return new Vector(0, 0);
    }
}
exports.default = Vector;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3rKoy":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
class Renderer {
    setSize(n) {
        this.size = n;
    }
    addLayer(name, layer) {
        if (name in this.namedLayers) return new Error(`${name} layer already attached to renderer`);
        this.namedLayers[name] = layer;
        this.layers.push(layer);
        this.orderLayers();
        return this;
    }
    removeLayer(name, layer) {
        if (name in this.namedLayers) {
            this.layerElements[name]?.remove();
            delete this.layerElements[name];
            delete this.namedLayers[name];
            const layerIndex = this.layers.indexOf(layer);
            if (layerIndex !== -1) this.layers.splice(layerIndex, 1);
        }
        this.orderLayers();
    }
    onBeforeDraw(cb) {
        this.beforeDraw = cb;
    }
    commit() {
        this.beforeDraw();
        for (let [name, layer] of Object.entries(this.namedLayers)){
            let layerEl = this.layerElements[name];
            if (!layerEl) {
                layerEl = document.createElement('div');
                layerEl.classList.add('asc-engine-layer-');
                layerEl.id = 'asc-engine-layer-' + name;
                layerEl.style.fontSize = `${this.size}px`;
                layerEl.style.top = `${layer.pos.y * this.size}px`;
                layerEl.style.left = `${layer.pos.x * this.size / 2}px`;
                layerEl.style.height = `${layer.size.y * this.size}px`;
                layerEl.style.width = `${layer.size.x * this.size / 2}px`;
                layerEl.style.zIndex = layer.z.toString();
                document.getElementById('asc-engine-layer-container')?.appendChild(layerEl);
                this.layerElements[name] = layerEl;
            }
            for (let op of layer.operations){
                let opEl = document.getElementById(`asc-engine-tile-${op.tile.id}`);
                if (!opEl) {
                    opEl = document.createElement('div');
                    opEl.classList.add('asc-engine-tile');
                    opEl.id = `asc-engine-tile-${op.tile.id}`;
                    layerEl.appendChild(opEl);
                }
                if (op.isVisible) {
                    opEl.innerHTML = op.char.replace(/ /g, '&nbsp;');
                    opEl.style.color = op.color.toCssString();
                    opEl.style.backgroundColor = op.background.toCssString();
                    opEl.style.top = `${op.pos.y * this.size}px`;
                    opEl.style.left = `${op.pos.x * this.size / 2}px`;
                    opEl.style.display = 'block';
                } else opEl.style.display = 'none';
            }
            layer.clear();
        }
        this.frames++;
    }
    orderLayers() {
        this.layers = this.layers.sort((la, lb)=>la.z - lb.z);
    }
    constructor(){
        this.namedLayers = {};
        this.layers = [];
        this.layerElements = {};
        this.size = 30;
        this.beforeDraw = ()=>{};
        this.frames = 0;
    }
}
exports.default = Renderer;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"hUdUl":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _color = require("./Color");
var _colorDefault = parcelHelpers.interopDefault(_color);
var _vector = require("./Vector");
var _vectorDefault = parcelHelpers.interopDefault(_vector);
class Tile {
    constructor(options){
        this.id = Math.random().toString(36).slice(2);
        this.char = options.char || ' ';
        this.color = options.color || new (0, _colorDefault.default)();
        this.background = options.background || new (0, _colorDefault.default)(0, 0, 0, 1);
        this.pos = options.pos || new (0, _vectorDefault.default)(0, 0);
        this.isVisible = options.isVisible || true;
    }
}
exports.default = Tile;

},{"./Color":"1zgQj","./Vector":"1idc1","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"j46fB":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _tile = require("../Tile");
var _tileDefault = parcelHelpers.interopDefault(_tile);
var _vector = require("../Vector");
var _vectorDefault = parcelHelpers.interopDefault(_vector);
var _color = require("../Color");
var _colorDefault = parcelHelpers.interopDefault(_color);
class Platform {
    constructor(width, height){
        this.tiles = Array.from({
            length: 4
        }, (_, i)=>{
            const x = width + i;
            const y = height;
            return new (0, _tileDefault.default)({
                char: '=',
                color: new (0, _colorDefault.default)(255, 255, 255, 255),
                pos: new (0, _vectorDefault.default)(x, y)
            });
        });
    }
}
exports.default = Platform;

},{"../Tile":"hUdUl","../Vector":"1idc1","../Color":"1zgQj","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"isB8M":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _tile = require("../Tile");
var _tileDefault = parcelHelpers.interopDefault(_tile);
var _vector = require("../Vector");
var _vectorDefault = parcelHelpers.interopDefault(_vector);
class TextBox {
    constructor(text, startPos){
        this.tiles = Array.from({
            length: text.length
        }, (_, i)=>{
            const character = text[i];
            const positionX = startPos.x + i;
            return new (0, _tileDefault.default)({
                char: character,
                pos: new (0, _vectorDefault.default)(positionX, startPos.y)
            });
        });
    }
}
exports.default = TextBox;

},{"../Tile":"hUdUl","../Vector":"1idc1","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"c0Lni":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _tile = require("../Tile");
var _tileDefault = parcelHelpers.interopDefault(_tile);
var _vector = require("../Vector");
var _vectorDefault = parcelHelpers.interopDefault(_vector);
class Button extends EventTarget {
    constructor(width, height, upperCorner, text = ''){
        super();
        if (width < text.length + 2) width = text.length + 2;
        if (height < 3) height = 3;
        var printingText = 0;
        this.tiles = Array.from({
            length: width * height
        }, (_, i)=>{
            var char = ' ';
            // box around the outside of the button
            if (i == 0) char = "\u2554";
            else if (i == width - 1) char = "\u2557";
            else if (i == width * height - width) char = "\u255A";
            else if (i == width * height - 1) char = "\u255D";
            else if (i < width || i >= width * height - width) char = "\u2550";
            else if (i % width == 0 || i % width == width - 1) char = "\u2551";
            else char = ' ';
            //center the text if possible
            if (i == Math.floor(height / 2) * width + Math.floor(width / 2 - Math.floor(text.length / 2))) {
                char = text[0];
                printingText += 1;
            } else if (printingText != 0 && printingText < text.length) {
                char = text[printingText];
                printingText += 1;
            }
            var x = i;
            var y = upperCorner.y;
            while(x >= width){
                x -= width;
                y += 1;
            }
            x += upperCorner.x;
            return new (0, _tileDefault.default)({
                char: char,
                pos: new (0, _vectorDefault.default)(x, y)
            });
        });
    }
    addEvent(name) {
        //set of all tiles in the button
        const tileIds = new Set(this.tiles.map((tile)=>"asc-engine-tile-" + tile.id));
        document.addEventListener("click", (event)=>{
            const target = event.target;
            if (!(target instanceof Element) || !tileIds.has(target.id)) return;
            if (typeof name == "function") name.call(target, event);
            else name.handleEvent(event);
        });
    }
}
exports.default = Button;

},{"../Tile":"hUdUl","../Vector":"1idc1","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["3dtlh","gH3Lb"], "gH3Lb", "parcelRequiree949", {})

//# sourceMappingURL=Stick-Figure-Jumping-Widget.34df32e0.js.map
