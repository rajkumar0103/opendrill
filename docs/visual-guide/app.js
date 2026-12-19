const PHASES = {
  plan: { name: 'Plan & prepare', color: '#8a7556' },
  shallow: { name: 'Shallow protection', color: '#2f7b83' },
  pressure: { name: 'Pressure control', color: '#b74a25' },
  reservoir: { name: 'Reservoir & finish', color: '#a97925' }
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
    site: ['Subsurface model', 'Casing scheme', 'Mud program', 'AFE and permits'],
    hook: 'Plan the hole before you drill the hole.'
  },
  {
    n: 2,
    phase: 'plan',
    rail: 'Site prep',
    title: 'Site preparation and rig mobilization',
    lede: 'Build the site, then build the well.',
    body: 'Clear and build the pad, roads and cellar; move in the rig; rig up the derrick, mud system, power and tanks.',
    why: 'The rig can only drill what the site and logistics support. Rig-up also sets the layout for safe casing and BOP operations.',
    site: ['Pad and cellar', 'Rig move', 'Rig-up', 'Mud tanks', 'Cranes'],
    hook: 'Build the site, then build the well.'
  },
  {
    n: 3,
    phase: 'shallow',
    rail: 'Spud',
    title: 'Spud well and drill conductor hole',
    lede: 'Spudding is the first turn of the bit.',
    body: 'A wide shallow conductor hole is drilled — or the conductor is driven — through soil and loose surface formations.',
    why: 'The conductor keeps the shallow hole open and gives the top of the well a stable foundation.',
    site: ['Spud', 'Shallow hole', 'Diverter and returns line', 'Conductor'],
    hook: 'Spud means the first bite of the ground.'
  },
  {
    n: 4,
    phase: 'shallow',
    rail: 'Conductor',
    title: 'Run conductor casing',
    lede: 'First steel in the ground.',
    body: 'Conductor pipe is run into the shallow hole and cemented — or driven, depending on the design. It provides the first steel barrier and supports later wellhead equipment.',
    why: 'Without it, loose surface sediments can collapse and the wellhead has nothing solid to sit on.',
    site: ['Conductor pipe', 'Cement unit', 'Wellhead base'],
    hook: 'First steel in the ground.'
  },
  {
    n: 5,
    phase: 'shallow',
    rail: 'Surface hole',
    title: 'Drill surface hole',
    lede: 'Go deeper, but protect the shallow water.',
    body: 'Drill a smaller hole below the conductor to the surface-casing depth, typically through shallow aquifers and weak formations.',
    why: 'This section must isolate shallow water and unstable ground before deeper, higher-pressure drilling begins.',
    site: ['Surface hole', 'Shallow hazards', 'Diverter system', 'Mud returns'],
    hook: 'Go deeper, but protect the shallow water.'
  },
  {
    n: 6,
    phase: 'shallow',
    rail: 'Surface csg',
    title: 'Run and cement surface casing',
    lede: 'Case it and cement it before pressure control.',
    body: 'Surface casing is run and cement is pumped down the casing and up the annulus, isolating shallow formations and supporting the wellhead.',
    why: 'Cement behind surface casing is a key barrier and the foundation for the BOP.',
    site: ['Surface casing', 'Cement head', 'Cement returns', 'Wellhead'],
    hook: 'Case it and cement it before pressure control.'
  },
  {
    n: 7,
    phase: 'pressure',
    rail: 'BOP',
    title: 'Install and test BOP system',
    lede: 'Test the brakes before the steep descent.',
    body: 'A blowout preventer stack is installed on the surface-casing wellhead and pressure-tested, along with the choke and kill lines.',
    why: 'The BOP is the last line of defence against a kick. It must be proven before drilling into deeper, pressured zones.',
    site: ['BOP stack', 'Annular and rams', 'Choke manifold', 'Pressure test'],
    hook: 'Test the brakes before the steep descent.'
  },
  {
    n: 8,
    phase: 'pressure',
    rail: 'Int. hole',
    title: 'Drill intermediate hole section(s)',
    lede: 'The long middle: watch pressure, keep the hole stable.',
    body: 'Drill below surface casing through deeper formations, often with higher mud weight and closer monitoring. There may be more than one intermediate section.',
    why: 'This section manages pressure transitions, unstable shale and lost-circulation risk before the reservoir is reached.',
    site: ['Intermediate hole', 'Mud weight', 'Kick monitoring', 'Casing point'],
    hook: 'The long middle: pressure and stability.'
  },
  {
    n: 9,
    phase: 'pressure',
    rail: 'Int. csg',
    title: 'Run and cement intermediate casing or liner',
    lede: 'Seal off the trouble before going deeper.',
    body: 'Intermediate casing or a liner is run and cemented to isolate problem zones and protect the pressure window for the next section.',
    why: 'It separates incompatible pressures and unstable rock so the reservoir section can be drilled safely.',
    site: ['Intermediate casing or liner', 'Liner hanger', 'Cement job', 'Cement evaluation'],
    hook: 'Seal the trouble before you go deeper.'
  },
  {
    n: 10,
    phase: 'reservoir',
    rail: 'Reservoir',
    title: 'Drill production or reservoir section',
    lede: 'Aim the well at the pay.',
    body: 'Drill the final hole section into the reservoir, often landing a horizontal well through the pay zone with geosteering.',
    why: 'This is where the well meets the resource. Hole placement and fluid selection directly affect productivity.',
    site: ['Reservoir section', 'Geosteering', 'Logging while drilling', 'Reservoir drill-in fluid'],
    hook: 'Aim the well at the pay.'
  },
  {
    n: 11,
    phase: 'reservoir',
    rail: 'Log and TD',
    title: 'Log, evaluate, and reach total depth',
    lede: 'Measure before you case.',
    body: 'At or near total depth, run wireline logs, take cores or pressure measurements, and confirm the reservoir and casing point.',
    why: 'The team needs evidence of pay, fluids and rock quality before committing the final casing string.',
    site: ['Wireline logs', 'Cores', 'Formation pressure', 'Total depth'],
    hook: 'Measure before you case.'
  },
  {
    n: 12,
    phase: 'reservoir',
    rail: 'Production csg',
    title: 'Run and cement production casing or liner',
    lede: 'The last steel before production.',
    body: 'Production casing or a liner is run across the reservoir and cemented, isolating zones and creating the conduit for completion.',
    why: 'This is the final steel barrier around the wellbore; cement coverage matters for zonal isolation and later stimulation.',
    site: ['Production casing or liner', 'Centralizers', 'Cement job', 'Cement evaluation'],
    hook: 'The last steel before production.'
  },
  {
    n: 13,
    phase: 'reservoir',
    rail: 'Complete',
    title: 'Complete, test, suspend, or abandon',
    lede: 'Turn steel and cement into a producing well — or seal it for good.',
    body: 'Perforate and complete the well, install tubing and the Christmas tree, then test it — or suspend or abandon it with approved barriers.',
    why: 'The well only becomes an asset when it can flow safely — or is left permanently safe if it cannot.',
    site: ['Perforations', 'Completion string', 'Packer', 'Christmas tree', 'Well test'],
    hook: 'Flow safely, or seal it for good.'
  }
];

const CASING_THRESHOLDS = {
  conductor: 4,
  surface: 6,
  intermediate: 9,
  production: 12
};

const rail = document.getElementById('stepRail');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const playBtn = document.getElementById('playBtn');
const playLabel = document.getElementById('playLabel');
const counterCurrent = document.getElementById('counterCurrent');
const stepTitle = document.getElementById('stepTitle');
const stepLede = document.getElementById('stepLede');
const stepBody = document.getElementById('stepBody');
const stepWhy = document.getElementById('stepWhy');
const stepSite = document.getElementById('stepSite');
const stepHook = document.getElementById('stepHook');
const phaseName = document.getElementById('phaseName');
const phaseDot = document.getElementById('phaseDot');
const cardStepNumber = document.getElementById('cardStepNumber');
const stepAnnouncement = document.getElementById('stepAnnouncement');
const svgDesc = document.getElementById('svgDesc');
const stepCard = document.getElementById('stepCard');
const legendItems = Array.from(document.querySelectorAll('.legend-item'));
const layers = Array.from(document.querySelectorAll('#wellSvg .layer'));

let currentStep = 1;
let playing = false;
let playTimer = null;

function buildRail() {
  STEPS.forEach((step) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'rail-step';
    button.dataset.step = String(step.n);
    button.dataset.phase = step.phase;
    button.setAttribute('aria-label', `Step ${String(step.n).padStart(2, '0')}: ${step.title}`);
    button.innerHTML = `<span class="rail-number">${String(step.n).padStart(2, '0')}</span><span class="rail-name">${step.rail}</span>`;
    button.addEventListener('click', () => {
      stopPlayback();
      setStep(step.n);
    });
    rail.appendChild(button);
  });
}

function inStepRange(layer, step) {
  if (layer.dataset.steps) {
    return layer.dataset.steps.split(',').map(Number).includes(step);
  }
  const from = Number(layer.dataset.from);
  const until = layer.dataset.until ? Number(layer.dataset.until) : Infinity;
  return Number.isFinite(from) && step >= from && step <= until;
}

function setLayerState(step) {
  layers.forEach((layer) => {
    layer.classList.toggle('on', inStepRange(layer, step));
  });
}

function setLegend(step) {
  legendItems.forEach((item) => {
    const casing = item.dataset.casing;
    item.classList.toggle('is-set', step >= CASING_THRESHOLDS[casing]);
  });
}

function setRailState(step) {
  rail.querySelectorAll('.rail-step').forEach((button) => {
    const buttonStep = Number(button.dataset.step);
    const isCurrent = buttonStep === step;
    button.classList.toggle('is-current', isCurrent);
    button.classList.toggle('is-past', buttonStep < step);
    if (isCurrent) {
      button.setAttribute('aria-current', 'step');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function setPlayState(state) {
  playing = state;
  playBtn.classList.toggle('is-playing', playing);
  playBtn.setAttribute('aria-pressed', String(playing));
  if (playing) {
    playLabel.textContent = 'Pause';
  } else if (currentStep === 13) {
    playLabel.textContent = 'Replay sequence';
  } else {
    playLabel.textContent = 'Play sequence';
  }
}

function stopPlayback() {
  if (playTimer) {
    clearInterval(playTimer);
    playTimer = null;
  }
  if (playing) {
    setPlayState(false);
  }
}

function startPlayback() {
  if (playing) {
    stopPlayback();
    return;
  }

  if (currentStep === 13) {
    setStep(1);
  }

  setPlayState(true);
  playTimer = setInterval(() => {
    if (currentStep < 13) {
      setStep(currentStep + 1);
    } else {
      stopPlayback();
    }
  }, 6400);
}

function renderStepContent(step) {
  const data = STEPS[step - 1];
  const phase = PHASES[data.phase];

  phaseName.textContent = phase.name;
  phaseDot.style.setProperty('--phase-color', phase.color);
  cardStepNumber.textContent = `Step ${String(step).padStart(2, '0')} of 13`;
  stepTitle.textContent = data.title;
  stepLede.textContent = data.lede;
  stepBody.textContent = data.body;
  stepWhy.textContent = data.why;
  stepHook.textContent = data.hook;
  counterCurrent.textContent = String(step).padStart(2, '0');

  stepSite.replaceChildren(
    ...data.site.map((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    })
  );

  svgDesc.textContent = `Step ${step}: ${data.title}. ${data.lede}`;
  stepAnnouncement.textContent = `Step ${step} of 13: ${data.title}. ${data.lede}`;
}

function setStep(step, syncHash = true) {
  const next = Math.max(1, Math.min(13, step));
  currentStep = next;

  renderStepContent(next);
  setLayerState(next);
  setLegend(next);
  setRailState(next);

  prevBtn.disabled = next === 1;
  nextBtn.disabled = next === 13;

  if (!playing) {
    setPlayState(false);
  }

  if (syncHash && window.location.hash !== `#step-${next}`) {
    history.replaceState(null, '', `#step-${next}`);
  }
}

prevBtn.addEventListener('click', () => {
  stopPlayback();
  setStep(currentStep - 1);
});

nextBtn.addEventListener('click', () => {
  stopPlayback();
  setStep(currentStep + 1);
});

playBtn.addEventListener('click', startPlayback);

document.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLElement && event.target.closest('button, a, input, textarea, select')) {
    return;
  }
  if (event.key === 'ArrowRight') {
    stopPlayback();
    setStep(currentStep + 1);
  }
  if (event.key === 'ArrowLeft') {
    stopPlayback();
    setStep(currentStep - 1);
  }
});

/* Quiz */
const QUESTIONS = [
  {
    topic: 'Order',
    question: 'What is installed and tested after surface casing is cemented?',
    options: ['Intermediate casing', 'The BOP stack', 'Production tubing'],
    correct: 1,
    explanation: 'The BOP goes on after surface casing because the cemented surface string gives it a stable wellhead and isolates the shallow section.'
  },
  {
    topic: 'Equipment',
    question: 'Which casing goes in the shallowest, widest hole?',
    options: ['Conductor', 'Surface casing', 'Production casing'],
    correct: 0,
    explanation: 'The conductor is the first and widest casing. It stabilises the shallow hole and supports the wellhead.'
  },
  {
    topic: 'Pattern',
    question: 'Which three actions repeat for each hole section?',
    options: ['Drill, log, complete', 'Drill, case, cement', 'Case, perforate, test'],
    correct: 1,
    explanation: 'The core rhythm is drill, case and cement. Logging is the extra step before production casing; the BOP is the extra step after surface casing.'
  },
  {
    topic: 'Order',
    question: 'When does reservoir logging and evaluation usually happen?',
    options: ['Before spudding the well', 'After drilling the reservoir, before production casing', 'After the Christmas tree is installed'],
    correct: 1,
    explanation: 'Logs and formation measurements are used to confirm the reservoir and decide the final casing point before production casing is run.'
  },
  {
    topic: 'Logic',
    question: 'Why is the BOP installed after surface casing rather than at the start?',
    options: ['It needs a stable, cemented wellhead and shallow hazards isolated', 'It cannot fit on a conductor', 'It is only used during completion'],
    correct: 0,
    explanation: 'Surface casing provides the foundation for the BOP and isolates shallow formations. Pressure control is then proven before drilling deeper, pressured zones.'
  },
  {
    topic: 'Finish',
    question: 'What is the final step in the sequence?',
    options: ['Run production casing', 'Reach total depth', 'Complete, test, suspend, or abandon the well'],
    correct: 2,
    explanation: 'After the final casing is cemented, the well is completed and tested — or suspended or abandoned with approved barriers.'
  }
];

const quizIndex = document.getElementById('quizIndex');
const quizTopic = document.getElementById('quizTopic');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const quizFeedbackText = document.getElementById('quizFeedbackText');
const quizNext = document.getElementById('quizNext');
const quizRestart = document.getElementById('quizRestart');
const scoreValue = document.getElementById('scoreValue');
const quizProgress = document.getElementById('quizProgress');
const quizCard = document.getElementById('quizCard');

let quizPosition = 0;
let quizScore = 0;
let answered = false;
let quizFinished = false;

function renderQuestion() {
  answered = false;
  quizFinished = false;
  const question = QUESTIONS[quizPosition];

  quizIndex.textContent = String(quizPosition + 1).padStart(2, '0');
  quizTopic.textContent = question.topic;
  quizQuestion.textContent = question.question;
  quizProgress.textContent = `Question ${quizPosition + 1} of ${QUESTIONS.length}`;
  quizFeedback.hidden = true;
  quizFeedbackText.textContent = '';
  quizNext.disabled = true;
  quizNext.textContent = quizPosition === QUESTIONS.length - 1 ? 'See score' : 'Next question';
  quizNext.hidden = false;
  quizRestart.hidden = true;
  quizOptions.replaceChildren();

  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.textContent = option;
    button.addEventListener('click', () => answerQuestion(index));
    quizOptions.appendChild(button);
  });
}

function answerQuestion(selected) {
  if (answered) return;
  answered = true;

  const question = QUESTIONS[quizPosition];
  const buttons = Array.from(quizOptions.querySelectorAll('.quiz-option'));

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) {
      button.classList.add('is-correct');
    } else if (index === selected) {
      button.classList.add('is-wrong');
    }
  });

  if (selected === question.correct) {
    quizScore += 1;
    scoreValue.textContent = String(quizScore);
  }

  const verdict = selected === question.correct ? 'Correct. ' : 'Not quite. ';
  quizFeedbackText.textContent = verdict + question.explanation;
  quizFeedback.hidden = false;
  quizNext.disabled = false;
}

function finishQuiz() {
  quizFinished = true;
  quizIndex.textContent = '06';
  quizTopic.textContent = 'Complete';
  quizQuestion.textContent = `You scored ${quizScore} out of ${QUESTIONS.length}.`;
  quizProgress.textContent = 'Check complete';
  quizOptions.replaceChildren();
  quizFeedback.hidden = true;
  quizFeedbackText.textContent = '';
  quizNext.hidden = true;
  quizRestart.hidden = false;

  const message = document.createElement('p');
  message.className = 'quiz-summary';
  message.textContent = quizScore === QUESTIONS.length
    ? 'You rebuilt the sequence cleanly. The drill–case–cement rhythm is doing its job.'
    : 'Revisit the walkthrough, then try again. Focus on the two interruptions: BOP after surface casing, logging before production casing.';
  quizOptions.appendChild(message);
}

quizNext.addEventListener('click', () => {
  if (!answered) return;
  if (quizPosition < QUESTIONS.length - 1) {
    quizPosition += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
});

quizRestart.addEventListener('click', () => {
  quizPosition = 0;
  quizScore = 0;
  scoreValue.textContent = '0';
  quizCard.classList.remove('is-finished');
  renderQuestion();
});

buildRail();

const hashMatch = window.location.hash.match(/^#step-(\d{1,2})$/);
const initialStep = hashMatch ? Number(hashMatch[1]) : 1;
setStep(initialStep, Boolean(hashMatch) || !window.location.hash);
renderQuestion();
