// The editor for your own digital twin: start from an instrument, change its parameters, use it, save it as a
// .json file (fib-view-twin/1) and load it again. The definition is checked by makeTwin (js/instruments.js).
import { INSTRUMENTS, twinTemplate, makeTwin, ION_LIST, GIS_LIST, ETCH_LIST, MODE_LIST } from './instruments.js';

const MODE_NAMES = { se: 'SE', inlens: 'In-lens', bse: 'BSE', ebsd: 'EBSD', tkd: 'TKD', eds: 'EDS', fib: 'Ion image', mill: 'Mill', gis: 'Deposit', sv: 'Slice & View', lam: 'Lamella', cryo: 'Cryo lamella', mc: 'Monte Carlo' };
const ION_NAMES = { Ga: 'Ga⁺', Xe: 'Xe⁺', Ar: 'Ar⁺', N: 'N⁺', O: 'O⁺' };
const ETCH_NAMES = { XeF2: 'XeF₂', H2O: 'H₂O' };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const list = (a) => (a ?? []).join(', ');
const nums = (s) => String(s).split(/[\s,;]+/).map(parseFloat).filter((v) => Number.isFinite(v));

export class TwinEditor {
  constructor({ onApply, onSave, onLoad }) {
    this.onApply = onApply; this.onSave = onSave; this.onLoad = onLoad;
    this.el = document.createElement('div'); this.el.id = 'twinEd'; this.el.className = 'modal'; this.el.hidden = true;
    this.el.innerHTML = '<div class="card"><button class="close" aria-label="Close">×</button><div class="tBody"></div></div>';
    document.body.appendChild(this.el);
    this.el.addEventListener('click', (e) => { if (e.target === this.el || e.target.closest('.close')) this.close(); });
    this.el.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.close(); });
  }
  close() { this.el.hidden = true; }
  // open with a definition (your twin, or a template from an instrument)
  open(def) { this.render(def ?? INSTRUMENTS.custom?.def ?? twinTemplate('generic')); this.el.hidden = false; }
  render(d) {
    const cb = (name, val, on, label) => `<label class="tw-cb"><input type="checkbox" name="${name}" value="${val}"${on ? ' checked' : ''}>${label}</label>`;
    const ionRows = ION_LIST.map((k) => `<tr><td>${cb('ions', k, d.ions.includes(k), ION_NAMES[k])}</td><td><input name="cur_${k}" value="${esc(list(d.ionCurrents?.[k]))}" placeholder="default strip"></td><td><input name="res_${k}" value="${esc(d.fibRes?.[k] ?? '')}" placeholder="—" inputmode="decimal"></td></tr>`).join('');
    this.el.querySelector('.tBody').innerHTML = `
      <p class="eyebrow">Digital twin</p><h2>Your <em>own instrument</em></h2>
      <p>Start from one of the instruments, change what your dual beam has, and press <b>Use this twin</b>. Save it as a file to load it again here, in Python (<code>fib.set(twin=…)</code>) or through the agent. Blank fields use the defaults.</p>
      <div class="tw-from"><span>Start from</span>${['h5uc', 'hydra', 'generic'].map((k) => `<button class="chip" data-from="${k}">${esc(INSTRUMENTS[k].short)}</button>`).join('')}${INSTRUMENTS.custom ? '<button class="chip" data-from="custom">My saved twin</button>' : ''}</div>
      <form class="tw" autocomplete="off">
        <div class="tw-grid">
          <label>Short name<input name="short" value="${esc(d.short)}" maxlength="24"></label>
          <label>Full name<input name="name" value="${esc(d.name)}"></label>
          <label class="wide">What it is for<input name="role" value="${esc(d.role)}"></label>
        </div>
        <h4>Ion column</h4>
        <table class="tw-ions"><tr><th>Species</th><th>Aperture strip at 30 kV (pA, comma-separated)</th><th>Best probe (nm)</th></tr>${ionRows}</table>
        <div class="tw-grid">
          <label>Lowest ion voltage (kV)<input name="kv0" value="${esc(d.ionKV?.[0])}" inputmode="decimal"></label>
          <label>Highest ion voltage (kV)<input name="kv1" value="${esc(d.ionKV?.[1])}" inputmode="decimal"></label>
        </div>
        <h4>Electron column</h4>
        <div class="tw-grid">
          <label class="wide">Best SEM resolution (kV:nm, comma-separated; blank = lens model)<input name="semRes" value="${esc((d.semRes ?? []).map(([a, b]) => `${a}:${b}`).join(', '))}" placeholder="1:0.7, 15:0.6"></label>
          ${cb('uc', '1', d.uc, 'Monochromator (UC mode below 5 kV and 100 pA)')}
        </div>
        <h4>Detectors and analytics</h4>
        <div class="tw-grid">
          <label>Chamber SE detector<input name="det_se" value="${esc(d.detectors?.se)}"></label>
          <label>In-lens detector<input name="det_inlens" value="${esc(d.detectors?.inlens)}"></label>
          <label>BSE detector<input name="det_bse" value="${esc(d.detectors?.bse)}"></label>
          <label>Ion-image detector<input name="det_ion" value="${esc(d.detectors?.ion)}"></label>
          <label>EDS detector area (mm², 0 = none)<input name="eds" value="${esc(d.eds ?? 0)}" inputmode="decimal"></label>
          <label>Cryo stage lowest °C (blank = none)<input name="cryo" value="${esc(d.cryo ?? '')}" inputmode="decimal" placeholder="none"></label>
          ${cb('ebsd', '1', d.ebsd, 'EBSD camera (EBSD and TKD)')}
        </div>
        <h4>Gases</h4>
        <div class="tw-row">${GIS_LIST.map((g) => cb('gis', g, d.gis?.includes(g), `${g} deposition`)).join('')}${ETCH_LIST.map((g) => cb('etch', g, d.etch?.includes(g), `${ETCH_NAMES[g]} etch`)).join('')}</div>
        <h4>Modes the instrument offers</h4>
        <div class="tw-row">${MODE_LIST.map((m) => cb('modes', m, d.modes?.includes(m), MODE_NAMES[m])).join('')}</div>
        <p class="tw-warn" hidden></p>
        <div class="buttons tw-actions"><button type="submit" class="btn primary">Use this twin</button><button type="button" class="btn" data-a="save">Save file</button><button type="button" class="btn" data-a="load">Load file…</button></div>
      </form>`;
    this.el.querySelectorAll('[data-from]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.from, t = k === 'custom' ? INSTRUMENTS.custom.def : twinTemplate(k);
      this.render({ ...t, short: this.form().short || t.short });
    }));
    const f = this.el.querySelector('form');
    f.addEventListener('submit', (e) => { e.preventDefault(); this.apply(); });
    f.querySelector('[data-a="save"]').addEventListener('click', () => { const r = makeTwin(this.form()); this.warn(r.warnings); this.onSave(r.inst.def); });
    f.querySelector('[data-a="load"]').addEventListener('click', () => this.onLoad());
  }
  // the form as a twin definition
  form() {
    const f = this.el.querySelector('form'); if (!f) return {};
    const fd = new FormData(f), v = (k) => String(fd.get(k) ?? '').trim();
    const ions = fd.getAll('ions'), ionCurrents = {}, fibRes = {};
    for (const k of ION_LIST) { const c = nums(v(`cur_${k}`)); if (c.length) ionCurrents[k] = c; const r = parseFloat(v(`res_${k}`)); if (r > 0) fibRes[k] = r; }
    const semRes = v('semRes') ? v('semRes').split(/[,;]+/).map((p) => p.split(':').map(parseFloat)).filter((p) => p.length === 2 && p.every(Number.isFinite)) : null;
    return {
      format: 'fib-view-twin/1', short: v('short'), name: v('name'), role: v('role'), ions, ionKV: [parseFloat(v('kv0')), parseFloat(v('kv1'))], ionCurrents, fibRes, semRes,
      uc: fd.has('uc'), detectors: { se: v('det_se'), inlens: v('det_inlens'), bse: v('det_bse'), ion: v('det_ion') }, eds: parseFloat(v('eds')) || 0, ebsd: fd.has('ebsd'),
      gis: fd.getAll('gis'), etch: fd.getAll('etch'), cryo: v('cryo') === '' ? null : parseFloat(v('cryo')), modes: fd.getAll('modes'),
    };
  }
  warn(w) { const p = this.el.querySelector('.tw-warn'); if (!p) return; p.hidden = !w.length; p.textContent = w.length ? `Adjusted: ${w.join('; ')}.` : ''; }
  apply() { const r = this.onApply(this.form()); this.warn(r.warnings); if (!r.warnings.length) this.close(); }
}
