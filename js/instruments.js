// Instrument presets for the digital twin: two commercial dual beams with typical manufacturer specifications, the
// teaching instrument, and your own twin (makeTwin below). The presets are Helios-family DualBeams: electron and
// ion columns 52° apart, coincidence point at 4 mm WD.
//
// semRes: best SEM resolution (nm) vs landing energy (kV); fibRes: best FIB resolution (nm) at 30 kV per ion, at the
// smallest current; ionCurrents: the aperture strip at 30 kV (pA). `modes` are the exhibit modes the hardware supports.
const ALL = ['se', 'inlens', 'bse', 'ebsd', 'tkd', 'eds', 'fib', 'mill', 'gis', 'sv', 'lam', 'cryo', 'mc'];

export const INSTRUMENTS = {
  h5uc: {
    key: 'h5uc', name: 'Thermo Scientific Helios 5 UC', short: 'Helios 5 UC', maker: 'Thermo Fisher Scientific', room: '', installed: '',
    role: 'Precision Ga⁺ milling, TEM lamellae and atom-probe tips, AutoTEM; small-volume tomography.',
    ecol: 'Elstar UC+ extreme-high-resolution FEG, monochromated (UC mode: energy spread < 0.2 eV below 5 kV and 100 pA); beam deceleration down to 20 eV',
    icol: 'Tomahawk HT Ga⁺ liquid-metal ion column', source: 'LMIS', ions: ['Ga'], ionKV: [0.5, 30],
    ionCurrents: { Ga: [1.1, 7.7, 24, 41, 80, 230, 430, 790, 2500, 9300, 21000, 47000, 65000, 100000] },
    fibRes: { Ga: 3.6 }, semRes: [[1, 0.7], [2, 0.6], [15, 0.6], [30, 0.6]], uc: true,
    detectors: { se: 'ETD (SE/BSE)', inlens: 'TLD (SE/BSE, immersion)', bse: 'ICD · DBS (CBS/ABS)', ion: 'ICE (SE/SI)', stem: 'Retractable STEM' },
    eds: { name: 'Oxford Ultim Max Infinity 170 mm²', area: 170 }, ebsd: null,
    gis: ['Pt', 'C', 'W'], gisName: 'MultiChem (C, Pt, W; mixed chemistries, flow control)', etch: [],
    manipulator: 'EasyLift micromanipulator; Kleindiek nanomanipulator', stage: 'Piezo stage', cryo: null,
    extras: ['Charge neutralizer (electron flood)', 'Integrated plasma cleaner'],
    software: ['AutoTEM 5', 'Auto Slice & View 5', 'Avizo 3D'],
    modes: ALL.filter((m) => !['ebsd', 'tkd', 'cryo'].includes(m)),
    spec: [['SEM resolution', '0.6 nm at 2–15 kV; < 0.7 nm at 1 kV (0.6 nm at 30 kV STEM)'], ['FIB resolution', '3.6 nm at 30 kV'], ['Ion beam', 'Ga⁺, 1 pA – 100 nA, 500 V – 30 kV'], ['EDS', 'Oxford Ultim Max Infinity, 170 mm²'], ['Gases', 'MultiChem: C, Pt, W'], ['Manipulator', 'EasyLift; Kleindiek'], ['Software', 'AutoTEM 5, Auto Slice & View 5']],
    typical: [],
  },
  hydra: {
    key: 'hydra', name: 'Thermo Scientific Helios 5 Hydra CX', short: 'Hydra PFIB', maker: 'Thermo Fisher Scientific', room: '', installed: '',
    role: 'Large-volume plasma milling, bulk 3D tomography with 3D EDS/EBSD, Ga-free preparation, cryo milling.',
    ecol: 'Elstar UC+ extreme-high-resolution FEG, monochromated (UC mode: < 0.2 eV); beam deceleration',
    icol: 'Hydra multi-ion inductively coupled plasma column (Xe, Ar, O, N; < 10 min to switch)', source: 'ICP plasma', ions: ['Xe', 'Ar', 'O', 'N'], ionKV: [2, 30],
    ionCurrents: {
      Xe: [1, 10, 30, 100, 300, 1000, 4000, 15000, 60000, 200000, 500000, 1300000, 2500000],
      Ar: [1, 10, 30, 100, 300, 1000, 4000, 15000, 60000, 200000, 500000, 1300000, 2500000],
      O: [1, 10, 30, 100, 300, 1000, 4000, 15000, 60000, 200000, 500000, 1300000, 2500000],
      N: [1, 10, 30, 100, 300, 1000, 4000, 15000, 60000, 200000, 500000, 1300000, 2500000],
    },
    fibRes: { Xe: 20 }, semRes: [[1, 0.7], [2, 0.6], [15, 0.6], [30, 0.6]], uc: true,
    detectors: { se: 'ETD (SE/BSE)', inlens: 'TLD (SE/BSE, immersion)', bse: 'ICD · DBS (CBS/ABS)', ion: 'ICE (SE/SI)', stem: 'Retractable STEM (BF, DF2, DF4, HAADF)' },
    eds: { name: 'Oxford Ultim Max 100 mm²', area: 100 }, ebsd: 'Oxford Symmetry S3 (~5800 patterns/s at 156 × 128 px)',
    gis: ['Pt', 'C', 'W'], gisName: 'MultiChem (C, Pt, W; mixed chemistries, flow control)', etch: [],
    manipulator: 'EasyLift micromanipulator with rotation', stage: '', cryo: { minC: -183, note: 'Cryo stage, down to ~90 K' },
    extras: ['Charge neutralizer'],
    software: ['AutoTEM 5', 'Auto Slice & View 5 (3D EDS, 3D EBSD)', 'MAPS 3', 'Avizo 3D'],
    modes: ALL,
    spec: [['SEM resolution', '0.6 nm at 2–15 kV; 0.7 nm at 1 kV'], ['FIB resolution', '< 20 nm at 30 keV (Xe⁺)'], ['Ion beam', 'Xe⁺, Ar⁺, O⁺, N⁺; 1 pA – 2.5 µA; < 10 min to switch species'], ['EDS / EBSD', 'Oxford Ultim Max 100 mm²; Oxford Symmetry S3'], ['Gases', 'MultiChem: C, Pt, W'], ['Cryo', 'Cryo stage to ~90 K']],
    typical: [],
  },
  generic: {
    key: 'generic', name: 'Teaching dual beam (all ions)', short: 'Teaching', maker: '', room: '', installed: '',
    role: 'Not a real instrument: every ion species, detector and the cryo stage on one column, for teaching and comparisons.',
    ecol: 'Schottky FEG', icol: 'Ga⁺ LMIS and multi-ion plasma column', source: 'both', ions: ['Ga', 'Xe', 'Ar', 'N', 'O'], ionKV: [1, 30],
    ionCurrents: null, fibRes: null, semRes: null, uc: false,
    detectors: { se: 'ETD', inlens: 'In-lens', bse: '4-quadrant BSE', ion: 'ion detector (SE/SI)', stem: '' },
    eds: { name: 'SDD', area: 100 }, ebsd: 'EBSD camera',
    gis: ['Pt', 'C', 'W'], gisName: 'Pt, C, W deposition; XeF₂ and H₂O etch', etch: ['XeF2', 'H2O'],
    manipulator: 'Manipulator needle', stage: '', cryo: { minC: -196, note: 'Cryo stage' }, extras: [], software: [],
    modes: ALL, spec: [], typical: [],
  },
};
export const PRESET_KEYS = ['h5uc', 'hydra'];
// the instruments to choose from: the presets, your own twin once there is one, and the teaching instrument
export const instKeys = () => [...PRESET_KEYS, ...(INSTRUMENTS.custom ? ['custom'] : []), 'generic'];
export const INST_KEYS = instKeys();
// which preset instrument offers an ion species or a mode (for switching when a visitor asks for it)
export function instrumentFor({ ion, mode, cryo } = {}, current = 'h5uc') {
  const ok = (k) => { const I = INSTRUMENTS[k]; return I && (!ion || I.ions.includes(ion)) && (!mode || I.modes.includes(mode)) && (!cryo || I.cryo); };
  if (ok(current)) return current;
  return PRESET_KEYS.find(ok) ?? 'generic';
}

// ------------------------------------------------------------------ your own digital twin
// A twin is a plain JSON object with the fields below (the file format of "Save twin"). Anything missing or invalid
// falls back to the instrument it was started from, so a twin file can be as short as {"short": "Lab FIB", "ions": ["Ga"]}.
export const ION_LIST = ['Ga', 'Xe', 'Ar', 'N', 'O'], GIS_LIST = ['Pt', 'C', 'W'], ETCH_LIST = ['XeF2', 'H2O'], MODE_LIST = ALL;
const num = (v) => (typeof v === 'number' ? v : parseFloat(v));
const pos = (v) => Number.isFinite(num(v)) && num(v) > 0;
export function twinTemplate(fromKey = 'generic') {
  const I = INSTRUMENTS[fromKey] ?? INSTRUMENTS.generic;
  return {
    format: 'fib-view-twin/1', short: 'My twin', name: `My dual beam (from the ${I.short})`, maker: '', role: 'A digital twin with your own parameters.',
    ions: [...I.ions], ionKV: [...I.ionKV], ionCurrents: I.ionCurrents ? structuredClone(I.ionCurrents) : {}, fibRes: I.fibRes ? { ...I.fibRes } : {},
    semRes: I.semRes ? structuredClone(I.semRes) : null, uc: I.uc,
    detectors: { ...I.detectors }, eds: I.eds ? I.eds.area : 0, ebsd: !!I.ebsd, gis: [...I.gis], etch: [...I.etch],
    cryo: I.cryo ? I.cryo.minC : null, modes: [...I.modes],
  };
}
// check and complete a twin definition; returns { inst, warnings }
export function makeTwin(def, fromKey = 'generic') {
  const t = { ...twinTemplate(fromKey), ...(def ?? {}) }, W = [];
  const ions = (Array.isArray(t.ions) ? t.ions : []).filter((k) => ION_LIST.includes(k));
  if (!ions.length) { W.push('no valid ion species: using Ga'); ions.push('Ga'); }
  let kv = Array.isArray(t.ionKV) ? t.ionKV.map(num) : [];
  if (!(kv.length === 2 && kv.every((v) => v >= 0.5 && v <= 30) && kv[0] < kv[1])) { W.push('ion voltage range must be two values between 0.5 and 30 kV: using 1–30'); kv = [1, 30]; }
  const ionCurrents = {}, fibRes = {};
  for (const k of ions) {
    const c = (t.ionCurrents?.[k] ?? []).map(num).filter((v) => v > 0 && v <= 1e7).sort((a, b) => a - b);
    if (c.length >= 2) ionCurrents[k] = [...new Set(c)]; else if (t.ionCurrents?.[k]?.length) W.push(`${k}: the aperture strip needs at least two currents`);
    if (pos(t.fibRes?.[k])) fibRes[k] = num(t.fibRes[k]);
  }
  let semRes = Array.isArray(t.semRes) ? t.semRes.map(([a, b]) => [num(a), num(b)]).filter(([a, b]) => a > 0 && a <= 30 && b > 0 && b < 50).sort((a, b) => a[0] - b[0]) : null;
  if (semRes && !semRes.length) semRes = null;
  let modes = (Array.isArray(t.modes) ? t.modes : ALL).filter((m) => ALL.includes(m));
  if (!modes.includes('se')) modes = ['se', ...modes];
  const cryo = t.cryo === null || t.cryo === '' || t.cryo === undefined || !Number.isFinite(num(t.cryo)) ? null : { minC: Math.max(-196, Math.min(-100, num(t.cryo))), note: 'Cryo stage' };
  if (!cryo) modes = modes.filter((m) => m !== 'cryo');
  const eds = pos(t.eds) ? { name: `EDS ${num(t.eds)} mm²`, area: num(t.eds) } : null;
  if (!eds) modes = modes.filter((m) => m !== 'eds');
  if (!t.ebsd) modes = modes.filter((m) => m !== 'ebsd' && m !== 'tkd');
  const gis = (t.gis ?? []).filter((g) => GIS_LIST.includes(g));
  if (!gis.length) modes = modes.filter((m) => m !== 'gis');
  const str = (v, d) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 80) : d);
  const det = { ...INSTRUMENTS.generic.detectors };
  for (const k of ['se', 'inlens', 'bse', 'ion']) det[k] = str(t.detectors?.[k], det[k]);
  const inst = {
    key: 'custom', short: str(t.short, 'My twin').slice(0, 24), name: str(t.name, 'My dual beam'), maker: str(t.maker, ''), room: '', installed: '',
    role: str(t.role, 'A digital twin with your own parameters.'), ecol: str(t.ecol, 'Field-emission electron column'), icol: str(t.icol, ions.includes('Ga') ? 'Ga⁺ liquid-metal ion column' : 'Plasma ion column'),
    source: ions.includes('Ga') ? 'LMIS' : 'ICP plasma', ions, ionKV: kv, ionCurrents, fibRes, semRes, uc: !!t.uc,
    detectors: det, eds, ebsd: t.ebsd ? 'EBSD camera' : null, gis: gis.length ? gis : ['Pt'], gisName: gis.join(', '), etch: (t.etch ?? []).filter((g) => ETCH_LIST.includes(g)),
    manipulator: 'Manipulator needle', stage: '', cryo, extras: [], software: [], modes,
    spec: [['Ion beam', `${ions.join(', ')} · ${kv[0]}–${kv[1]} kV`], ['SEM resolution', semRes ? semRes.map(([a, b]) => `${b} nm at ${a} kV`).join(', ') : 'not calibrated (lens model)'], ['FIB resolution', Object.entries(fibRes).map(([k, v]) => `${k} ${v} nm`).join(', ') || 'not calibrated (source model)']],
    typical: [], def: null,
  };
  // the definition as it was accepted, for saving
  inst.def = { format: 'fib-view-twin/1', short: inst.short, name: inst.name, maker: inst.maker, role: inst.role, ions, ionKV: kv, ionCurrents, fibRes, semRes, uc: inst.uc, detectors: { se: det.se, inlens: det.inlens, bse: det.bse, ion: det.ion }, eds: eds ? eds.area : 0, ebsd: !!t.ebsd, gis: inst.gis, etch: inst.etch, cryo: cryo ? cryo.minC : null, modes };
  return { inst, warnings: W };
}
export function setTwin(def, fromKey) { const r = makeTwin(def, fromKey); INSTRUMENTS.custom = r.inst; return r; }
