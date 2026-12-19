const PHASES = {
  plan: { name: 'Plan and prepare', color: '#d8c18f' },
  shallow: { name: 'Shallow protection', color: '#7fd0d4' },
  pressure: { name: 'Pressure control', color: '#ee9b74' },
  reservoir: { name: 'Reservoir and finish', color: '#e9c477' },
};

const STEPS = [
  {
    n: 1,
    phase: 'plan',
    rail: 'Planning',
    title: 'Well planning',
    lede: 'Design the well before anyone builds it.',
    body: 'Engineers set the target, map pore pressure and fracture gradients, choose casing seats and mud weights, and write the drilling program and permits.',
    why: 'Every later decision — casing depth, BOP rating, mud weight — starts here. A weak plan shows up as trouble thousands of metres down.',
    hook: 'Plan the hole before you drill the hole.',
  },
  {
    n: 2,
    phase: 'plan',
    rail: 'Site prep',
    title: 'Site preparation and rig mobilization',
    lede: 'Build the site, then build the well.',
    body: 'Clear and build the pad, roads and cellar; move in the rig; rig up the derrick, mud system, power and tanks.',
    why: 'The rig can only drill what the site and logistics support. Rig-up also sets the layout for safe casing and BOP operations.',
    hook: 'Build the site, then build the well.',
  },
  {
    n: 3,
    phase: 'shallow',
    rail: 'Spud',
    title: 'Spud well and drill conductor hole',
    lede: 'Spudding is the first turn of the bit.',
    body: 'A wide shallow conductor hole is drilled — or the conductor is driven — through soil and loose surface formations.',
    why: 'The conductor keeps the shallow hole open and gives the top of the well a stable foundation.',
    hook: 'Spud means the first bite of the ground.',
  },
  {
    n: 4,
    phase: 'shallow',
    rail: 'Conductor',
    title: 'Run conductor casing',
    lede: 'First steel in the ground.',
    body: 'Conductor pipe is run into the shallow hole and cemented — or driven, depending on the design. It provides the first steel barrier and supports later wellhead equipment.',
    why: 'Without it, loose surface sediments can collapse and the wellhead has nothing solid to sit on.',
    hook: 'First steel in the ground.',
  },
  {
    n: 5,
    phase: 'shallow',
    rail: 'Surface hole',
    title: 'Drill surface hole',
    lede: 'Go deeper, but protect the shallow water.',
    body: 'Drill a smaller hole below the conductor to the surface-casing depth, typically through shallow aquifers and weak formations.',
    why: 'This section must isolate shallow water and unstable ground before deeper, higher-pressure drilling begins.',
    hook: 'Go deeper, but protect the shallow water.',
  },
  {
    n: 6,
    phase: 'shallow',
    rail: 'Surface csg',
    title: 'Run and cement surface casing',
    lede: 'Case it and cement it before pressure control.',
    body: 'Surface casing is run and cement is pumped down the casing and up the annulus, isolating shallow formations and supporting the wellhead.',
    why: 'Cement behind surface casing is a key barrier and the foundation for the BOP.',
    hook: 'Case it and cement it before pressure control.',
  },
  {
    n: 7,
    phase: 'pressure',
    rail: 'BOP',
    title: 'Install and test BOP system',
    lede: 'Test the brakes before the steep descent.',
    body: 'A blowout preventer stack is installed on the surface-casing wellhead and pressure-tested, along with the choke and kill lines.',
    why: 'The BOP is the last line of defence against a kick. It must be proven before drilling into deeper, pressured zones.',
    hook: 'Test the brakes before the steep descent.',
  },
  {
    n: 8,
    phase: 'pressure',
    rail: 'Int. hole',
    title: 'Drill intermediate hole section(s)',
    lede: 'The long middle: watch pressure, keep the hole stable.',
    body: 'Drill below surface casing through deeper formations, often with higher mud weight and closer monitoring. There may be more than one intermediate section.',
    why: 'This section manages pressure transitions, unstable shale and lost-circulation risk before the reservoir is reached.',
    hook: 'The long middle: pressure and stability.',
  },
  {
    n: 9,
    phase: 'pressure',
    rail: 'Int. csg',
    title: 'Run and cement intermediate casing or liner',
    lede: 'Seal off the trouble before going deeper.',
    body: 'Intermediate casing or a liner is run and cemented to isolate problem zones and protect the pressure window for the next section.',
    why: 'It separates incompatible pressures and unstable rock so the reservoir section can be drilled safely.',
    hook: 'Seal the trouble before you go deeper.',
  },
  {
    n: 10,
    phase: 'reservoir',
    rail: 'Reservoir',
    title: 'Drill production or reservoir section',
    lede: 'Aim the well at the pay.',
    body: 'Drill the final hole section into the reservoir, often landing a horizontal well through the pay zone with geosteering.',
    why: 'This is where the well meets the resource. Hole placement and fluid selection directly affect productivity.',
    hook: 'Aim the well at the pay.',
  },
  {
    n: 11,
    phase: 'reservoir',
    rail: 'Log and TD',
    title: 'Log, evaluate, and reach total depth',
    lede: 'Measure before you case.',
    body: 'At or near total depth, run wireline logs, take cores or pressure measurements, and confirm the reservoir and casing point.',
    why: 'The team needs evidence of pay, fluids and rock quality before committing the final casing string.',
    hook: 'Measure before you case.',
  },
  {
    n: 12,
    phase: 'reservoir',
    rail: 'Production csg',
    title: 'Run and cement production casing or liner',
    lede: 'The last steel before production.',
    body: 'Production casing or a liner is run across the reservoir and cemented, isolating zones and creating the conduit for completion.',
    why: 'This is the final steel barrier around the wellbore; cement coverage matters for zonal isolation and later stimulation.',
    hook: 'The last steel before production.',
  },
  {
    n: 13,
    phase: 'reservoir',
    rail: 'Complete',
    title: 'Complete, test, suspend, or abandon',
    lede: 'Turn steel and cement into a producing well — or seal it for good.',
    body: 'Perforate and complete the well, install tubing and the Christmas tree, then test it — or suspend or abandon it with approved barriers.',
    why: 'The well only becomes an asset when it can flow safely — or is left permanently safe if it cannot.',
    hook: 'Flow safely, or seal it for good.',
  },
];

const CASING_THRESHOLDS = {
  conductor: 4,
  surface: 6,
  intermediate: 9,
  production: 12,
};

const SITE = {
  1: ['Subsurface model', 'Casing scheme', 'Mud program', 'AFE and permits'],
  2: ['Pad and cellar', 'Rig move', 'Rig-up', 'Mud tanks', 'Cranes'],
  3: ['Spud', 'Shallow hole', 'Diverter and returns line', 'Conductor'],
  4: ['Conductor pipe', 'Cement unit', 'Wellhead base'],
  5: ['Surface hole', 'Shallow hazards', 'Diverter system', 'Mud returns'],
  6: ['Surface casing', 'Cement head', 'Cement returns', 'Wellhead'],
  7: ['BOP stack', 'Annular and rams', 'Choke manifold', 'Pressure test'],
  8: ['Intermediate hole', 'Mud weight', 'Kick monitoring', 'Casing point'],
  9: ['Intermediate casing or liner', 'Liner hanger', 'Cement job', 'Cement evaluation'],
  10: ['Reservoir section', 'Geosteering', 'Logging while drilling', 'Reservoir drill-in fluid'],
  11: ['Wireline logs', 'Cores', 'Formation pressure', 'Total depth'],
  12: ['Production casing or liner', 'Centralizers', 'Cement job', 'Cement evaluation'],
  13: ['Perforations', 'Completion string', 'Packer', 'Christmas tree', 'Well test'],
};

const SVG = `<svg id="dsvWellSvg" class="dsv-svg" viewBox="0 0 680 820" role="img" aria-labelledby="svgTitle svgDesc" preserveAspectRatio="xMidYMid meet">
              <title id="svgTitle">Schematic of a well being built through the drilling sequence</title>
              <desc id="svgDesc">Step 1: Well planning. A planned well path is shown from surface to the reservoir.</desc>
              <defs>
                <pattern id="reservoirDots" width="18" height="18" patternUnits="userSpaceOnUse">
                  <circle cx="4" cy="5" r="1.3" fill="#9c7536" opacity=".55"/>
                  <circle cx="13" cy="12" r="1" fill="#9c7536" opacity=".4"/>
                </pattern>
                <pattern id="groundHatch" width="10" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#8f8169" stroke-width="1" opacity=".35"/>
                </pattern>
              </defs>

              <g class="geology" aria-hidden="true">
                <rect x="0" y="220" width="680" height="110" fill="#e9dabf"/>
                <rect x="0" y="330" width="680" height="100" fill="#d6e7e4"/>
                <rect x="0" y="430" width="680" height="230" fill="#ddd7c9"/>
                <rect x="0" y="660" width="680" height="160" fill="#ecd4a5"/>
                <rect x="0" y="660" width="680" height="160" fill="url(#reservoirDots)"/>
                <line x1="0" y1="220" x2="680" y2="220" stroke="#26312d" stroke-width="1.5"/>
                <rect x="0" y="222" width="680" height="7" fill="url(#groundHatch)" opacity=".55"/>
                <text class="geo-label" x="42" y="255">SURFACE</text>
                <text class="geo-label" x="42" y="385">SHALLOW AQUIFER</text>
                <text class="geo-label" x="42" y="565">DEEP FORMATIONS</text>
                <text class="geo-label geo-label-res" x="42" y="735">RESERVOIR</text>
              </g>

              <g class="layer" data-steps="1" aria-hidden="true">
                <path d="M340 220V780" fill="none" stroke="#7c6b50" stroke-width="2" stroke-dasharray="7 9"/>
                <circle cx="340" cy="780" r="12" fill="none" stroke="#c8511f" stroke-width="2"/>
                <circle cx="340" cy="780" r="4" fill="#c8511f"/>
                <path d="M316 780h48M340 756v48" stroke="#c8511f" stroke-width="1" opacity=".55"/>
                <rect x="248" y="204" width="184" height="16" fill="none" stroke="#8a7556" stroke-width="1.4" stroke-dasharray="4 6" opacity=".6"/>
                <path d="M270 220L300 150M410 220L380 150M300 150L325 62M380 150L355 62M325 62H355M306 132H374M312 111H368M318 90H362M323 71H357M306 132L368 111M374 132L312 111M318 90L357 71M362 90L323 71" fill="none" stroke="#7c6b50" stroke-width="1.5" stroke-dasharray="4 6" opacity=".58"/>
              </g>

              <g class="layer site-prep" data-steps="2" aria-hidden="true">
                <rect x="76" y="196" width="46" height="18" rx="2" fill="#f7f1e5" stroke="#26312d" stroke-width="1.5"/>
                <rect x="122" y="200" width="14" height="14" rx="2" fill="#f7f1e5" stroke="#26312d" stroke-width="1.5"/>
                <circle cx="91" cy="216" r="5" fill="#26312d"/>
                <circle cx="130" cy="216" r="5" fill="#26312d"/>
                <path d="M168 214h64M168 209h64M174 204h52" stroke="#6d7c78" stroke-width="3" stroke-linecap="round"/>
                <path d="M468 214h66M468 208h66" stroke="#6d7c78" stroke-width="4" stroke-linecap="round"/>
                <path d="M520 202v12M540 202v12" stroke="#26312d" stroke-width="1.2" opacity=".6"/>
              </g>

              <g class="layer derrick" data-from="2" aria-hidden="true">
                <path d="M270 220L300 150M410 220L380 150" fill="none" stroke="#26312d" stroke-width="3"/>
                <path d="M275 220L300 176M405 220L380 176" fill="none" stroke="#26312d" stroke-width="1.4" opacity=".75"/>
                <rect x="286" y="146" width="108" height="8" rx="2" fill="#26312d"/>
                <path d="M300 150L325 62M380 150L355 62" fill="none" stroke="#26312d" stroke-width="3"/>
                <path d="M325 62H355M306 132H374M312 111H368M318 90H362M323 71H357" fill="none" stroke="#26312d" stroke-width="1.6"/>
                <path d="M306 132L368 111M374 132L312 111M312 111L362 90M368 111L318 90M318 90L357 71M362 90L323 71" fill="none" stroke="#26312d" stroke-width="1.1" opacity=".8"/>
                <rect x="320" y="49" width="40" height="12" rx="2" fill="#26312d"/>
                <rect x="328" y="82" width="24" height="14" rx="1" fill="#f7f1e5" stroke="#26312d" stroke-width="1.5"/>
                <path d="M340 61v21M340 96v44" stroke="#26312d" stroke-width="1.2" stroke-dasharray="3 3"/>
              </g>

              <g class="layer hole" data-steps="3" aria-hidden="true">
                <rect x="300" y="220" width="80" height="130" fill="#3d413b"/>
                <rect x="300" y="220" width="80" height="14" fill="#f0e7d7"/>
              </g>
              <g class="layer drill" data-steps="3" aria-hidden="true">
                <path d="M340 140v201" stroke="#f4efe4" stroke-width="7"/>
                <path class="drill-line" d="M340 140v196" stroke="#26312d" stroke-width="3"/>
                <path d="M340 140v150" stroke="#d4551f" stroke-width="2" stroke-dasharray="5 16" class="drill-motion"/>
                <path d="M331 337h18l-5 12h-8z" fill="#26312d"/>
                <circle class="bit-pulse" cx="340" cy="347" r="9" fill="none" stroke="#d4551f" stroke-width="2"/>
              </g>

              <g class="layer cement" data-from="4" aria-hidden="true">
                <rect x="300" y="220" width="80" height="130" fill="#b7b0a3" opacity=".8"/>
              </g>
              <g class="layer casing casing-conductor" data-from="4" aria-hidden="true">
                <rect x="307" y="220" width="66" height="126" fill="#f8f3e8" stroke="#788286" stroke-width="3"/>
                <path d="M307 344h66" stroke="#788286" stroke-width="5"/>
              </g>

              <g class="layer hole" data-steps="5" aria-hidden="true">
                <rect x="312" y="346" width="56" height="174" fill="#3d413b"/>
              </g>
              <g class="layer drill" data-steps="5" aria-hidden="true">
                <path d="M340 140v371" stroke="#f4efe4" stroke-width="7"/>
                <path class="drill-line" d="M340 140v366" stroke="#26312d" stroke-width="3"/>
                <path d="M340 190v290" stroke="#d4551f" stroke-width="2" stroke-dasharray="5 16" class="drill-motion"/>
                <path d="M331 507h18l-5 12h-8z" fill="#26312d"/>
                <circle class="bit-pulse" cx="340" cy="517" r="9" fill="none" stroke="#d4551f" stroke-width="2"/>
              </g>

              <g class="layer cement cement-surface" data-from="6" aria-hidden="true">
                <rect x="309" y="220" width="62" height="126" fill="#b7b0a3" opacity=".8"/>
                <rect x="312" y="346" width="56" height="174" fill="#b7b0a3" opacity=".8"/>
              </g>
              <g class="layer casing casing-surface" data-from="6" aria-hidden="true">
                <rect x="317" y="220" width="46" height="296" fill="#f8f3e8" stroke="#2f7b83" stroke-width="3"/>
                <path d="M317 514h46" stroke="#2f7b83" stroke-width="5"/>
              </g>

              <g class="layer bop" data-from="7" data-until="12" aria-hidden="true">
                <rect x="304" y="204" width="72" height="16" rx="2" fill="#f4e8d4" stroke="#b74a25" stroke-width="2"/>
                <rect x="310" y="174" width="60" height="30" rx="2" fill="#f4e8d4" stroke="#b74a25" stroke-width="2"/>
                <rect x="312" y="157" width="56" height="17" rx="7" fill="#f4e8d4" stroke="#b74a25" stroke-width="2"/>
                <path d="M370 188h32" stroke="#b74a25" stroke-width="5"/>
                <rect x="400" y="181" width="11" height="14" rx="1" fill="#f4e8d4" stroke="#b74a25" stroke-width="2"/>
                <circle cx="318" cy="189" r="1.6" fill="#b74a25"/><circle cx="330" cy="189" r="1.6" fill="#b74a25"/>
                <circle cx="350" cy="189" r="1.6" fill="#b74a25"/><circle cx="362" cy="189" r="1.6" fill="#b74a25"/>
              </g>
              <g class="layer bop-test" data-steps="7" aria-hidden="true">
                <circle class="test-pulse" cx="340" cy="186" r="42" fill="none" stroke="#d4551f" stroke-width="2" stroke-dasharray="4 7"/>
              </g>

              <g class="layer hole" data-steps="8" aria-hidden="true">
                <rect x="319" y="516" width="42" height="144" fill="#3d413b"/>
              </g>
              <g class="layer drill" data-steps="8" aria-hidden="true">
                <path d="M340 140v511" stroke="#f4efe4" stroke-width="7"/>
                <path class="drill-line" d="M340 140v506" stroke="#26312d" stroke-width="3"/>
                <path d="M340 250v380" stroke="#d4551f" stroke-width="2" stroke-dasharray="5 16" class="drill-motion"/>
                <path d="M331 647h18l-5 12h-8z" fill="#26312d"/>
                <circle class="bit-pulse" cx="340" cy="657" r="9" fill="none" stroke="#d4551f" stroke-width="2"/>
              </g>

              <g class="layer cement cement-intermediate" data-from="9" aria-hidden="true">
                <rect x="319" y="220" width="42" height="440" fill="#b7b0a3" opacity=".8"/>
              </g>
              <g class="layer casing casing-intermediate" data-from="9" aria-hidden="true">
                <rect x="323" y="220" width="34" height="436" fill="#f8f3e8" stroke="#b48437" stroke-width="3"/>
                <path d="M323 654h34" stroke="#b48437" stroke-width="5"/>
              </g>

              <g class="layer hole" data-steps="10,11" aria-hidden="true">
                <rect x="325" y="656" width="30" height="132" fill="#3d413b"/>
              </g>
              <g class="layer drill" data-steps="10" aria-hidden="true">
                <path d="M340 140v639" stroke="#f4efe4" stroke-width="7"/>
                <path class="drill-line" d="M340 140v634" stroke="#26312d" stroke-width="3"/>
                <path d="M340 300v450" stroke="#d4551f" stroke-width="2" stroke-dasharray="5 16" class="drill-motion"/>
                <path d="M331 775h18l-5 12h-8z" fill="#26312d"/>
                <circle class="bit-pulse" cx="340" cy="785" r="9" fill="none" stroke="#d4551f" stroke-width="2"/>
              </g>

              <g class="layer logging" data-steps="11" aria-hidden="true">
                <path d="M340 146v604" stroke="#f4efe4" stroke-width="5"/>
                <path d="M340 146v604" stroke="#2f5d62" stroke-width="1.5" stroke-dasharray="4 5"/>
                <rect x="329" y="744" width="22" height="32" rx="2" fill="#f8f3e8" stroke="#2f5d62" stroke-width="2"/>
                <path d="M335 752h10M335 758h10M335 764h10" stroke="#2f5d62" stroke-width="1.5"/>
              </g>

              <g class="layer cement cement-production" data-from="12" aria-hidden="true">
                <rect x="325" y="220" width="30" height="564" fill="#b7b0a3" opacity=".8"/>
              </g>
              <g class="layer casing casing-production" data-from="12" aria-hidden="true">
                <rect x="328" y="220" width="24" height="560" fill="#f8f3e8" stroke="#c8511f" stroke-width="3"/>
                <path d="M328 778h24" stroke="#c8511f" stroke-width="5"/>
              </g>

              <g class="layer completion" data-steps="13" aria-hidden="true">
                <path d="M334 220v482M346 220v482" stroke="#2f5d62" stroke-width="2.5"/>
                <rect x="329" y="694" width="22" height="12" rx="1" fill="#2f5d62"/>
                <path d="M352 724h11M352 740h11M352 756h11M352 772h11M329 724h-11M329 740h-11M329 756h-11M329 772h-11" stroke="#d4551f" stroke-width="3"/>
                <path d="M340 690v-8" stroke="#d4551f" stroke-width="1.5" stroke-dasharray="2 3"/>
                <path d="M337 652v-8M343 662v-8M337 672v-8" stroke="#d4551f" stroke-width="1.5" opacity=".7"/>
                <rect x="318" y="199" width="44" height="21" rx="2" fill="#f8f3e8" stroke="#2f5d62" stroke-width="2.5"/>
                <rect x="314" y="178" width="52" height="17" rx="2" fill="#f8f3e8" stroke="#2f5d62" stroke-width="2.5"/>
                <rect x="322" y="162" width="36" height="12" rx="2" fill="#f8f3e8" stroke="#2f5d62" stroke-width="2.5"/>
                <path d="M362 204h28" stroke="#2f5d62" stroke-width="4"/>
                <rect x="388" y="197" width="10" height="14" rx="1" fill="#f8f3e8" stroke="#2f5d62" stroke-width="2"/>
                <path d="M340 162v-9" stroke="#2f5d62" stroke-width="3"/>
              </g>
            </svg>`;

function inStepRange(layer, step) {
  if (layer.dataset.steps) {
    return layer.dataset.steps.split(',').map(Number).includes(step);
  }
  const from = Number(layer.dataset.from);
  const until = layer.dataset.until ? Number(layer.dataset.until) : Infinity;
  return Number.isFinite(from) && step >= from && step <= until;
}

export function createDrillingVisual() {
  const card = document.createElement('div');
  card.className = 'diagram-card dsv-card';
  card.innerHTML = `
    <div class="diagram-head">
      <div>
        <span class="diagram-kicker">Interactive well sequence</span>
        <strong>Build the well, step by step</strong>
        <small>Select a stage or play the sequence. The drawing is schematic and not to scale.</small>
      </div>
      <span class="dsv-count" aria-hidden="true"><span data-dsv-current>01</span>/13</span>
    </div>
    <div class="dsv-rail-wrap">
      <div class="dsv-rail" data-dsv-rail role="group" aria-label="Drilling sequence steps"></div>
    </div>
    <div class="dsv-layout">
      <div class="dsv-stage">
        <div class="dsv-stage-label"><span>Well schematic</span><span>Not to scale</span></div>
        <div class="dsv-svg-wrap">${SVG}</div>
        <div class="dsv-legend" aria-label="Casing legend">
          <span data-casing="conductor"><i aria-hidden="true"></i>Conductor</span>
          <span data-casing="surface"><i aria-hidden="true"></i>Surface</span>
          <span data-casing="intermediate"><i aria-hidden="true"></i>Intermediate</span>
          <span data-casing="production"><i aria-hidden="true"></i>Production</span>
        </div>
      </div>
      <div class="dsv-detail" data-dsv-detail aria-live="polite">
        <div class="dsv-meta"><span class="dsv-dot" data-dsv-dot aria-hidden="true"></span><span data-dsv-phase></span></div>
        <p class="dsv-stepnum" data-dsv-stepnum></p>
        <h4 class="dsv-title" data-dsv-title></h4>
        <p class="dsv-lede" data-dsv-lede></p>
        <p class="dsv-body" data-dsv-body></p>
        <div class="dsv-site" data-dsv-site aria-label="What you would see at this stage"></div>
        <div class="dsv-why"><span>Why it matters</span><p data-dsv-why></p></div>
        <p class="dsv-hook" data-dsv-hook></p>
      </div>
    </div>
    <div class="dsv-controls">
      <div class="dsv-buttons">
        <button type="button" data-dsv-prev aria-label="Previous step">Previous</button>
        <button type="button" class="dsv-play" data-dsv-play aria-pressed="false"><span data-dsv-play-label>Play sequence</span></button>
        <button type="button" data-dsv-next aria-label="Next step">Next</button>
      </div>
      <span class="dsv-progress" data-dsv-progress aria-live="polite">Step 1 of 13</span>
    </div>`;

  const rail = card.querySelector('[data-dsv-rail]');
  const svg = card.querySelector('.dsv-svg');
  const layers = [...svg.querySelectorAll('.layer')];
  const legendItems = [...card.querySelectorAll('.dsv-legend [data-casing]')];
  const detail = {
    current: card.querySelector('[data-dsv-current]'),
    phase: card.querySelector('[data-dsv-phase]'),
    dot: card.querySelector('[data-dsv-dot]'),
    stepnum: card.querySelector('[data-dsv-stepnum]'),
    title: card.querySelector('[data-dsv-title]'),
    lede: card.querySelector('[data-dsv-lede]'),
    body: card.querySelector('[data-dsv-body]'),
    site: card.querySelector('[data-dsv-site]'),
    why: card.querySelector('[data-dsv-why]'),
    hook: card.querySelector('[data-dsv-hook]'),
    progress: card.querySelector('[data-dsv-progress]'),
  };
  const prev = card.querySelector('[data-dsv-prev]');
  const next = card.querySelector('[data-dsv-next]');
  const play = card.querySelector('[data-dsv-play]');
  const playLabel = card.querySelector('[data-dsv-play-label]');
  let currentStep = 1;
  let playing = false;
  let timer = null;

  for (const step of STEPS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'dsv-tab';
    button.dataset.step = String(step.n);
    button.dataset.phase = step.phase;
    button.setAttribute('aria-label', `Step ${String(step.n).padStart(2, '0')}: ${step.title}`);
    button.innerHTML = `<span>${String(step.n).padStart(2, '0')}</span><small>${step.rail}</small>`;
    button.addEventListener('click', () => {
      stopPlayback();
      setStep(step.n);
    });
    rail.append(button);
  }

  function setLayerState(step) {
    for (const layer of layers) layer.classList.toggle('on', inStepRange(layer, step));
  }

  function setLegend(step) {
    for (const item of legendItems) {
      item.classList.toggle('is-set', step >= CASING_THRESHOLDS[item.dataset.casing]);
    }
  }

  function setRailState(step) {
    for (const button of rail.querySelectorAll('.dsv-tab')) {
      const isCurrent = Number(button.dataset.step) === step;
      button.classList.toggle('is-current', isCurrent);
      button.classList.toggle('is-past', Number(button.dataset.step) < step);
      if (isCurrent) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
  }

  function setPlayState(state) {
    playing = state;
    play.classList.toggle('is-playing', playing);
    play.setAttribute('aria-pressed', String(playing));
    playLabel.textContent = playing ? 'Pause' : currentStep === 13 ? 'Replay sequence' : 'Play sequence';
  }

  function stopPlayback() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (playing) setPlayState(false);
  }

  function startPlayback() {
    if (playing) {
      stopPlayback();
      return;
    }
    if (currentStep === 13) setStep(1);
    setPlayState(true);
    timer = setInterval(() => {
      if (currentStep < 13) setStep(currentStep + 1);
      else stopPlayback();
    }, 6000);
  }

  function renderStep(step) {
    const data = STEPS[step - 1];
    const phase = PHASES[data.phase];
    detail.current.textContent = String(step).padStart(2, '0');
    detail.phase.textContent = phase.name;
    detail.dot.style.setProperty('--dsv-phase', phase.color);
    detail.stepnum.textContent = `Step ${String(step).padStart(2, '0')} of 13`;
    detail.title.textContent = data.title;
    detail.lede.textContent = data.lede;
    detail.body.textContent = data.body;
    detail.site.replaceChildren(...SITE[step].map((item) => {
      const tag = document.createElement('span');
      tag.textContent = item;
      return tag;
    }));
    detail.why.textContent = data.why;
    detail.hook.textContent = data.hook;
    detail.progress.textContent = `Step ${step} of 13: ${data.title}`;
    const svgTitle = svg.querySelector('title');
    const svgDesc = svg.querySelector('desc');
    if (svgTitle) svgTitle.textContent = `Step ${step} of 13: ${data.title}`;
    if (svgDesc) svgDesc.textContent = data.lede;
    svg.setAttribute('aria-label', `Step ${step} of 13: ${data.title}. ${data.lede}`);
  }

  function setStep(step) {
    const target = Math.max(1, Math.min(13, step));
    currentStep = target;
    renderStep(target);
    setLayerState(target);
    setLegend(target);
    setRailState(target);
    prev.disabled = target === 1;
    next.disabled = target === 13;
    if (playing && target === 13) stopPlayback();
    else if (!playing) setPlayState(false);
  }

  prev.addEventListener('click', () => {
    stopPlayback();
    setStep(currentStep - 1);
  });
  next.addEventListener('click', () => {
    stopPlayback();
    setStep(currentStep + 1);
  });
  play.addEventListener('click', startPlayback);

  setStep(1);
  return card;
}
