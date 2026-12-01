const BOARD_SIZE = 8;
const SPEED_DELAYS = { 1: 700, 2: 300, 3: 90 };
const SPEED_NAMES = { 1: "Yavaş", 2: "Orta", 3: "Hızlı" };

const elements = {
  board: document.querySelector("#chessboard"),
  boardCaption: document.querySelector("#board-caption"),
  iteration: document.querySelector("#iteration-chip"),
  conflicts: document.querySelector("#conflict-count"),
  conflictBar: document.querySelector("#conflict-bar"),
  populationCount: document.querySelector("#population-count"),
  chromosome: document.querySelector("#chromosome"),
  solutionNote: document.querySelector("#solution-note"),
  solutionIcon: document.querySelector("#solution-icon"),
  start: document.querySelector("#start-button"),
  reset: document.querySelector("#reset-button"),
  state: document.querySelector("#run-state"),
  speed: document.querySelector("#speed-slider"),
  speedValue: document.querySelector("#speed-value"),
  populationInput: document.querySelector("#population-input"),
  crossoverInput: document.querySelector("#crossover-input"),
  mutationInput: document.querySelector("#mutation-input"),
  iterationsInput: document.querySelector("#iterations-input"),
  announcement: document.querySelector("#announcement"),
};

let population = [];
let iteration = 0;
let timer = null;
let running = false;
let finished = false;
let runConfig = null;

function penalty(individual) {
  let conflicts = 0;

  for (let first = 0; first < BOARD_SIZE; first += 1) {
    for (let second = first + 1; second < BOARD_SIZE; second += 1) {
      if (Math.abs(first - second) === Math.abs(individual[first] - individual[second])) {
        conflicts += 1;
      }
    }
  }

  return conflicts;
}

function crossover(parentOne, parentTwo, crossoverRate) {
  if (Math.random() >= crossoverRate) {
    return [...parentOne];
  }

  const first = Math.floor(Math.random() * (BOARD_SIZE - 1));
  const second = first + 1 + Math.floor(Math.random() * (BOARD_SIZE - first - 1));
  const child = Array(BOARD_SIZE).fill(null);
  child.splice(first, second - first, ...parentOne.slice(first, second));

  const remaining = parentTwo.filter((gene) => !child.includes(gene));
  let nextGene = 0;

  for (let column = 0; column < BOARD_SIZE; column += 1) {
    if (child[column] === null) {
      child[column] = remaining[nextGene];
      nextGene += 1;
    }
  }

  return child;
}

function mutate(individual, mutationRate) {
  if (Math.random() >= mutationRate) {
    return individual;
  }

  const result = [...individual];
  const first = Math.floor(Math.random() * BOARD_SIZE);
  let second = Math.floor(Math.random() * (BOARD_SIZE - 1));
  if (second >= first) second += 1;

  if (Math.random() < 0.5) {
    [result[first], result[second]] = [result[second], result[first]];
  } else {
    result.splice(second, 0, result.splice(first, 1)[0]);
  }

  return result;
}

function makeIndividual() {
  const individual = Array.from({ length: BOARD_SIZE }, (_, index) => index + 1);
  for (let index = individual.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [individual[index], individual[swapIndex]] = [individual[swapIndex], individual[index]];
  }
  return individual;
}

function renderBoard(individual) {
  const conflicts = new Set();
  for (let first = 0; first < BOARD_SIZE; first += 1) {
    for (let second = first + 1; second < BOARD_SIZE; second += 1) {
      if (Math.abs(first - second) === Math.abs(individual[first] - individual[second])) {
        conflicts.add(`${first}:${individual[first] - 1}`);
        conflicts.add(`${second}:${individual[second] - 1}`);
      }
    }
  }

  const squares = [];
  for (let row = BOARD_SIZE - 1; row >= 0; row -= 1) {
    for (let column = 0; column < BOARD_SIZE; column += 1) {
      const square = document.createElement("div");
      square.className = `square ${(row + column) % 2 === 0 ? "light" : "dark"}`;
      const hasQueen = individual[column] - 1 === row;

      if (conflicts.has(`${column}:${row}`)) square.classList.add("conflict");
      if (hasQueen) {
        const queen = document.createElement("span");
        queen.className = "queen";
        queen.setAttribute("aria-hidden", "true");
        queen.textContent = "♛";
        square.append(queen);
      }

      squares.push(square);
    }
  }

  elements.board.replaceChildren(...squares);
  const score = penalty(individual);
  elements.board.setAttribute(
    "aria-label",
    score === 0
      ? "Sekiz vezir yerleşti; hiçbir vezir diğerine saldırmıyor."
      : `Sekiz vezir yerleşti; ${score} çapraz çakışma var.`,
  );
  elements.conflicts.textContent = String(score);
  elements.conflictBar.style.width = `${(score / 28) * 100}%`;
  elements.conflictBar.style.backgroundColor = score === 0 ? "#5d9169" : "#c98e57";
  elements.chromosome.textContent = `[ ${individual.join(", ")} ]`;
  elements.boardCaption.textContent = score === 0 ? "Geçerli çözüm bulundu" : "En iyi aday çözüm";
}

function setState(text, className) {
  elements.state.textContent = text;
  elements.state.className = `run-state${className ? ` ${className}` : ""}`;
}

function updateIteration() {
  elements.iteration.textContent = `ADIM ${String(iteration).padStart(3, "0")}`;
}

function readRunConfig() {
  const inputs = [
    elements.populationInput,
    elements.crossoverInput,
    elements.mutationInput,
    elements.iterationsInput,
  ];
  const invalidInput = inputs.find((input) => !input.checkValidity());

  if (invalidInput) {
    invalidInput.reportValidity();
    return null;
  }

  return {
    populationSize: elements.populationInput.valueAsNumber,
    crossoverRate: elements.crossoverInput.valueAsNumber / 100,
    mutationRate: elements.mutationInput.valueAsNumber / 100,
    maxIterations: elements.iterationsInput.valueAsNumber,
  };
}

function stopTimer() {
  if (timer !== null) {
    window.clearTimeout(timer);
    timer = null;
  }
}

function finish(success) {
  running = false;
  finished = true;
  stopTimer();
  elements.start.innerHTML = '<span aria-hidden="true">▶</span> Yeniden başlat';
  setState(success ? "ÇÖZÜLDÜ" : "TAMAMLANDI", success ? "solved" : "");
  elements.solutionIcon.textContent = success ? "✓" : "↗";
  elements.solutionNote.textContent = success
    ? `${iteration}. adımda çakışmasız bir çözüm bulundu.`
    : `${runConfig.maxIterations} adımda çözüm bulunamadı; gösterilen en iyi aday korunuyor.`;
  elements.announcement.textContent = success
    ? `${iteration}. adımda geçerli çözüm bulundu.`
    : `${runConfig.maxIterations} adım tamamlandı. Bu denemede çözüm bulunamadı.`;
}

function step() {
  if (!running) return;

  population.sort((first, second) => penalty(first) - penalty(second));
  const best = population[0];
  iteration += 1;
  updateIteration();
  renderBoard(best);

  if (penalty(best) === 0) {
    finish(true);
    return;
  }

  if (iteration >= runConfig.maxIterations) {
    finish(false);
    return;
  }

  const firstParentIndex = Math.floor(Math.random() * population.length);
  let secondParentIndex = Math.floor(Math.random() * (population.length - 1));
  if (secondParentIndex >= firstParentIndex) secondParentIndex += 1;
  const child = mutate(
    crossover(
      population[firstParentIndex],
      population[secondParentIndex],
      runConfig.crossoverRate,
    ),
    runConfig.mutationRate,
  );

  const worstIndex = population.length - 1;
  if (penalty(child) <= penalty(population[worstIndex])) {
    population[worstIndex] = child;
  }

  timer = window.setTimeout(step, SPEED_DELAYS[elements.speed.value]);
}

function start() {
  if (running) {
    running = false;
    stopTimer();
    elements.start.innerHTML = '<span aria-hidden="true">▶</span> Devam et';
    setState("DURAKLATILDI", "");
    return;
  }

  if (finished || population.length === 0) {
    const config = readRunConfig();
    if (!config) return;

    runConfig = config;
    population = Array.from({ length: runConfig.populationSize }, makeIndividual);
    elements.populationCount.textContent = String(runConfig.populationSize);
    iteration = 0;
    finished = false;
    elements.solutionIcon.textContent = "◎";
    elements.solutionNote.textContent = "Çözüm aranırken değerler burada görünecek.";
    updateIteration();
    renderBoard(population[0]);
  }

  running = true;
  elements.start.innerHTML = '<span aria-hidden="true">Ⅱ</span> Duraklat';
  setState("ÇALIŞIYOR", "running");
  elements.announcement.textContent = "Simülasyon başladı.";
  step();
}

function reset() {
  running = false;
  finished = false;
  population = [];
  iteration = 0;
  stopTimer();
  elements.start.innerHTML = '<span aria-hidden="true">▶</span> Başlat';
  elements.iteration.textContent = "ADIM 000";
  elements.board.replaceChildren();
  elements.board.setAttribute("aria-label", "Vezirlerin yerleşimini gösteren boş satranç tahtası");
  elements.boardCaption.textContent = "Başlangıç bekleniyor";
  elements.conflicts.textContent = "—";
  elements.conflictBar.style.width = "100%";
  elements.conflictBar.style.backgroundColor = "#c98e57";
  elements.chromosome.textContent = "[ —, —, —, —, —, —, —, — ]";
  elements.solutionNote.textContent = "Çözüm aranırken değerler burada görünecek.";
  elements.solutionIcon.textContent = "◎";
  elements.announcement.textContent = "Simülasyon sıfırlandı.";
  setState("HAZIR", "");
}

elements.start.addEventListener("click", start);
elements.reset.addEventListener("click", reset);
elements.populationInput.addEventListener("input", () => {
  if (population.length === 0) {
    const value = elements.populationInput.valueAsNumber;
    elements.populationCount.textContent = Number.isFinite(value) ? String(value) : "—";
  }
});
elements.speed.addEventListener("input", () => {
  elements.speedValue.textContent = SPEED_NAMES[elements.speed.value];
  if (running) {
    stopTimer();
    timer = window.setTimeout(step, SPEED_DELAYS[elements.speed.value]);
  }
});

for (let row = BOARD_SIZE - 1; row >= 0; row -= 1) {
  for (let column = 0; column < BOARD_SIZE; column += 1) {
    const square = document.createElement("div");
    square.className = `square ${(row + column) % 2 === 0 ? "light" : "dark"}`;
    elements.board.append(square);
  }
}
