//#region Errors
window.onerror = function (message, source, line, column, error) {
  let msg = message;
  if (error && error.stack) msg += `\n${error.stack}`;
  else msg += `\n@${source}:${line}:${column}`;
  if (typeof logger !== 'undefined' && logger.error) logger.error(msg);
  return true;
};

window.onunhandledrejection = function (event) {
  const err = event.reason;
  let msg = err && err.message ? err.message : String(err);
  if (err && err.stack) msg += `\n${err.stack}`;
  if (typeof logger !== 'undefined' && logger.error) logger.error(msg);
};
//#endregion

//#region Progress UI
const RUN_T0 = Date.now();
let CURRENT_STAGE = 0;

function get_launcher_target() {
  let wantPm = false;
  try { wantPm = localStorage.getItem('wkal_launcher_choice') === 'payload-manager'; } catch (e) {}
  return {
    wantPm,
    elfName: wantPm ? 'payload.elf' : 'elf-launcher.elf',
    label: wantPm ? 'Payload Manager' : 'Elf Launcher',
  };
}

function log_line(text) {
  try {
    if (typeof logger !== 'undefined' && logger.info) {
      logger.info(text);
    } else {
      const pre = document.getElementById('console');
      if (pre) pre.textContent += text + '\n';
    }
    const box = document.getElementById('log-output');
    if (box) box.scrollTop = box.scrollHeight;
  } catch (ignore) {}
}

function set_pill(text, cls) {
  try {
    const el = document.getElementById('run-pill');
    if (!el) return;
    el.textContent = text;
    el.classList.remove('ok', 'bad');
    if (cls) el.classList.add(cls);
  } catch (ignore) {}
}

function set_top_step(n, allDone) {
  try {
    const items = document.querySelectorAll('#run-steps .en-step');
    for (let i = 0; i < items.length; i++) {
      const k = parseInt(items[i].getAttribute('data-step'), 10);
      items[i].classList.remove('active', 'done');
      if (allDone || k < n) items[i].classList.add('done');
      else if (k === n) items[i].classList.add('active');
    }
  } catch (ignore) {}
}

function set_stage(idx, allDone) {
  CURRENT_STAGE = idx;
  try {
    const rows = document.querySelectorAll('#dbg-stage .en-row');
    for (let i = 0; i < rows.length; i++) {
      const k = parseInt(rows[i].getAttribute('data-st'), 10);
      const ic = rows[i].querySelector('.en-ic');
      rows[i].classList.remove('active', 'done', 'fail');
      if (allDone || k < idx) {
        rows[i].classList.add('done');
        if (ic) ic.innerHTML = '&#10003;';
      } else if (k === idx) {
        rows[i].classList.add('active');
        if (ic) ic.innerHTML = '&#9679;';
      } else {
        if (ic) ic.innerHTML = '&#9675;';
      }
    }
  } catch (ignore) {}
}

let RECENT_SAVED = false;
function save_recent_run(result, stage) {
  if (RECENT_SAVED) return;
  RECENT_SAVED = true;
  try {
    const KEY = 'wkal_jb_history';
    const ms = Math.max(0, Date.now() - RUN_T0);
    let fw = typeof FW_VERSION !== 'undefined' ? String(FW_VERSION) : '';
    if (!fw) {
      const m = /PlayStation 5\/(\d+\.\d+)/.exec(navigator.userAgent || '');
      if (m) fw = m[1];
    }
    const entry = {
      ts: Date.now(),
      chain: 'elnino',
      fw,
      stage: stage || (result === 'ok' ? 'done' : 'fail'),
      result: result || 'ok',
      ms,
      duration: (ms / 1000).toFixed(1) + 's',
      store: '',
    };
    let arr = [];
    try {
      arr = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(arr)) arr = [];
    } catch (e) { arr = []; }
    arr.unshift(entry);
    if (arr.length > 12) arr = arr.slice(0, 12);
    localStorage.setItem(KEY, JSON.stringify(arr));
  } catch (ignore) {}
}

function show_elapsed() {
  try {
    const el = document.getElementById('elapsed-msg');
    if (!el) return;
    const sec = ((Date.now() - RUN_T0) / 1000).toFixed(1);
    el.textContent = `${sec}s`;
    el.hidden = false;
  } catch (ignore) {}
}

function show_firmware(fw, supported) {
  try {
    const el = document.getElementById('fw-detect');
    if (!el) return;
    el.textContent = `PS5 firmware ${fw} - ${supported ? 'supported' : 'not supported'}`;
    el.classList.remove('fw-ok', 'fw-bad');
    el.classList.add(supported ? 'fw-ok' : 'fw-bad');
    el.hidden = false;
  } catch (ignore) {}
}

function set_status(text) {
  try {
    const t = document.getElementById('status-text');
    if (t) t.textContent = text;
  } catch (ignore) {}
}

function show_success() {
  save_recent_run('ok', 'done');
  set_status('Jailbroken');
}

function show_fail(shortReason) {
  save_recent_run('fail', 'fail');
  set_pill('Jailbreak failed', 'bad');
  try {
    const row = document.querySelector(`#dbg-stage .en-row[data-st="${CURRENT_STAGE}"]`);
    if (row) {
      row.classList.remove('active', 'done');
      row.classList.add('fail');
      const ic = row.querySelector('.en-ic');
      if (ic) ic.innerHTML = '&#10007;';
    }
  } catch (ignore) {}
  show_elapsed();
  try {
    const b = document.getElementById('restart-banner');
    if (b) {
      b.textContent = shortReason
        ? `Failed (${shortReason}). Restart the PS5 and open this page again.`
        : 'Something failed. Restart the PS5 and open this page again.';
      b.hidden = false;
    }
  } catch (ignore) {}
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
//#endregion

//#region Loader
const LOAD_TIMEOUT_MS = 15000;
const CACHE_TAG = String(Date.now());

const CHAIN_BASE = (function () {
  const self = document.currentScript && document.currentScript.src;
  const m = self && self.match(/^(.*\/)src\/main\.js(?:\?.*)?$/);
  return m ? m[1] : '';
})();

function load_script(src) {
  if (CHAIN_BASE && src.indexOf('://') === -1) {
    src = CHAIN_BASE + src;
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error(`Timeout loading script: ${src}`));
    }, LOAD_TIMEOUT_MS);

    function cleanup() {
      clearTimeout(timer);
      script.onload = null;
      script.onerror = null;
      script.remove();
    }

    script.src = src.split('?')[0];
    script.onload = () => {
      cleanup();
      resolve();
    };
    script.onerror = () => {
      cleanup();
      reject(new Error(`Failed to load script: ${src}`));
    };

    document.head.appendChild(script);
  });
}

async function launch_elf_via_elfldr(elfUrl, target) {
  const tips = [
    'http://127.0.0.1:9021/data/elf-launcher/' + target.elfName + '?t=' + Date.now(),
    'http://127.0.0.1:9021/?uri=' + encodeURIComponent(elfUrl) + '&t=' + Date.now(),
  ];
  log_line('Sending ' + target.elfName + ' to elfldr :9021...');

  let lastErr = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    await sleep(attempt === 0 ? 1000 : 800);
    for (let i = 0; i < tips.length; i++) {
      try {
        const resp = await fetch(tips[i], { method: 'GET', cache: 'no-store' });
        const body = (await resp.text()).trim();
        if (body) log_line('elfldr: ' + body);
        if (!resp.ok || (body && /Error/i.test(body))) {
          lastErr = new Error(body || ('HTTP ' + resp.status));
          continue;
        }
        log_line(target.label + ' sent to elfldr');
        return;
      } catch (e) {
        lastErr = e;
      }
    }
    log_line('Retry ' + (attempt + 1) + ': ' + ((lastErr && lastErr.message) || lastErr));
  }
  throw lastErr || new Error('elfldr did not respond on :9021');
}

async function wait_for_elf_launcher(timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      await fetch('http://127.0.0.1:1000/?t=' + Date.now(), { mode: 'no-cors', cache: 'no-store' });
      return true;
    } catch (e) {}
    await sleep(500);
  }
  return false;
}
//#endregion

//#region Bootstrap
function wait_for_page_paint() {
  return new Promise((resolve) => {
    function afterLoad() {
      const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 16));
      raf(() => raf(resolve));
    }
    if (document.readyState === 'complete') {
      afterLoad();
    } else {
      window.addEventListener('load', afterLoad, { once: true });
    }
  });
}

async function main() {
  await wait_for_page_paint();
  const target = get_launcher_target();
  try {
    const lbl = document.getElementById('st-payload-label');
    if (lbl) lbl.textContent = 'Opening ' + target.label;
  } catch (ignore) {}

  set_top_step(1, false);
  set_stage(0, false);
  set_pill('Preparing...', '');

  await load_script('src/core.js');
  logger.init();
  version.init();
  await load_script('src/firmware/supported.js');

  if (version.console !== 5) throw new Error(`Unsupported console ${version.console}`);

  const fw_supported =
    typeof SUPPORTED_FIRMWARES !== 'undefined' && SUPPORTED_FIRMWARES.indexOf(FW_VERSION) !== -1;
  show_firmware(FW_VERSION, fw_supported);

  if (!fw_supported) {
    set_status('Unsupported firmware');
    show_fail(`FW ${FW_VERSION} not supported`);
    return;
  }

  set_stage(1, false);
  log_line('Loading offsets and chain for ' + FW_VERSION);
  await load_script(`src/firmware/offsets/${FW_VERSION}.js`);
  if (typeof OFFSETS === 'undefined' || OFFSETS.firmware !== FW_VERSION) {
    throw new Error(`Offsets do not match firmware ${FW_VERSION}`);
  }
  await load_script(`src/firmware/calibration/${FW_VERSION}.js`);
  if (typeof GEOMETRY === 'undefined' || GEOMETRY.firmware !== FW_VERSION) {
    throw new Error(`Calibration does not match firmware ${FW_VERSION}`);
  }
  await load_script('src/firmware/impl.js');
  await load_script('src/webkit/arw.js');
  const bootScript = /(?:\?|&)(?:full|debug|slow)=1\b/.test(window.location.search)
    ? 'src/native/boot.original.js'
    : 'src/native/boot.fast.js';
  await load_script(bootScript);
  await load_script('src/native/rop.js');
  await load_script('src/native/call.js');
  await load_script('src/native/arena.js');
  await load_script('src/userland.js');
  await load_script('src/webkit/fontranges-entry.js');

  set_top_step(2, false);
  set_stage(2, false);
  set_pill('Jailbreaking...', '');
  await sleep(120);

  const result = await fontranges_main();
  if (!result.ok) {
    const shortCode = String(result.verdict || 'unknown').split('|')[0];
    logger.error(`verdict: ${result.verdict}`);
    show_fail(shortCode);
    return;
  }

  show_success();
  set_stage(3, false);
  set_pill('Starting elfldr...', '');
  log_line('elfldr started on :9021');
  await sleep(250);

  set_stage(4, false);
  set_pill('Opening ' + target.label + '...', '');

  const elfUrl = new URL('../payloads/' + target.elfName, window.location.href).href;
  if (window.location.protocol === 'https:') {
    // PS5 WebKit blocks fetch() from HTTPS to http://127.0.0.1:9021 (Mixed Content).
    // Top-level navigation is allowed, and elfldr fetches the HTTPS payload URI directly.
    set_top_step(3, true);
    set_stage(5, true);
    save_recent_run('ok', 'done');
    set_pill('Jailbroken', 'ok');
    show_elapsed();
    await sleep(1000);
    window.location.href = 'http://127.0.0.1:9021/?uri=' + encodeURIComponent(elfUrl);
    return;
  }

  await launch_elf_via_elfldr(elfUrl, target);

  set_top_step(3, true);
  set_stage(5, true);
  save_recent_run('ok', 'done');
  set_pill('Jailbroken', 'ok');
  show_elapsed();

  if (!target.wantPm) {
    await wait_for_elf_launcher(6000);
    try { window.location.href = 'http://127.0.0.1:1000/'; } catch (e) {}
  }
}
//#endregion

main().catch((error) => {
  const msg = (error && error.message) ? error.message : String(error);
  if (typeof logger !== 'undefined' && logger.error) logger.error((error && error.stack) || error);
  show_fail(msg);
});
