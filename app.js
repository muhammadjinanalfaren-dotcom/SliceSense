import { lessons } from "./lessons.js";

const activity = document.querySelector("#activity");
const topics = document.querySelector("#topics");
const steps = document.querySelector("#steps");
const stepNames = ["Predict", "Explore", "Apply"];
const results = readResults();
document.querySelector("footer nav").innerHTML = document.querySelector(".mast nav").innerHTML;

function readResults() {
  try {
    const saved = JSON.parse(localStorage.getItem("sliceSense.v1"));
    return lessons.map((lesson, index) => saved?.[index]);
  } catch {
    return [];
  }
}

let topic = 0;
let stage = 0;
let example = 0;
let diagnostic;
let transfer;

function fraction([numerator, denominator]) {
  return `<span class="fraction" role="math" aria-label="${numerator} over ${denominator}">
    <span aria-hidden="true">${numerator}</span><span aria-hidden="true">${denominator}</span>
  </span>`;
}

function comparison({ pair, wholes, unit }) {
  return `<div class="comparison">${pair.map((value, index) => `
    <div class="fraction-tile">
      ${fraction(value)}
      ${wholes ? `<small>of ${wholes[index]} ${unit}</small>` : ""}
    </div>`).join('<em class="versus">vs.</em>')}</div>`;
}

function choices(name, label, options) {
  return `<fieldset><legend>${label}</legend><div class="choices ${name === "answer" ? "answer-choices" : ""}">
    ${options.map((option, index) => `<label><input type="radio" name="${name}" value="${index}" required><span>${option}</span></label>`).join("")}
  </div></fieldset>`;
}

function questionView(question) {
  return `<h1 id="activity-title" tabindex="-1">${question.question}</h1>
    <p class="intro">${question.context}</p>
    ${comparison(question)}
    <form>
      ${choices("answer", "Your prediction", question.choices)}
      ${choices("reason", "What’s your reasoning?", question.reasons)}
      <button class="primary" type="submit">${stage === 0 ? "Explore the model" : "Check my understanding"} <span aria-hidden="true">→</span></button>
    </form>`;
}

function modelBars({ pair, wholes, unit }, scale = wholes && Math.max(...wholes)) {
  return `<div class="model-bars">${pair.map(([numerator, denominator], index) => {
    const width = wholes ? 100 * wholes[index] / scale : 100;
    const pieces = Array.from({ length: denominator }, (_, piece) => `<span class="${piece < numerator ? "shaded" : ""}"></span>`).join("");
    const label = `${numerator} of ${denominator} pieces shaded${wholes ? `, whole size ${wholes[index]} ${unit}` : ""}`;
    return `<div class="model-row">
      <div class="model-key">${fraction([numerator, denominator])}${wholes ? `<span>of ${wholes[index]} ${unit}</span>` : ""}</div>
      <div class="bar-space"><div class="bar" role="img" aria-label="${label}" style="width:${width}%">${pieces}</div></div>
    </div>`;
  }).join("")}</div>`;
}

function lessonView(lesson) {
  return `<h1 id="activity-title" tabindex="-1">See what the pieces show</h1>
    <p class="intro">${lesson.diagnostic.feedback[diagnostic.reason]}</p>
    <div class="model">
      <div class="example-controls" role="group" aria-label="Model example">
        ${lesson.examples.map(({ label }, index) => `<button type="button" data-example="${index}" aria-pressed="${example === index}">${label}</button>`).join("")}
      </div>
      <div id="model-example" aria-live="polite">${exampleContent(lesson)}</div>
    </div>
    <p class="takeaway">${lesson.model}</p>
    <button class="primary" type="button" data-next>Try a new problem <span aria-hidden="true">→</span></button>`;
}

function exampleContent(lesson) {
  const model = lesson.examples[example];
  return `${modelBars(model)}<p>${model.note}</p>`;
}

function verdict(question, response) {
  const answerCorrect = response.answer === question.answer;
  const reasonCorrect = response.reason === question.reason;
  return `${answerCorrect ? "Correct answer" : "Answer to revisit"} · ${reasonCorrect ? "Sound reasoning" : "Reasoning to revisit"}`;
}

function resultView(lesson) {
  const understood = transfer.answer === lesson.transfer.answer && transfer.reason === lesson.transfer.reason;
  return `<h1 id="activity-title" tabindex="-1">${understood ? "You applied the idea" : "Here’s what to revisit"}</h1>
    <p class="intro">${lesson.transfer.explanation}</p>
    <div class="model result-model">${modelBars(lesson.transfer)}</div>
    <dl class="results">
      <div><dt>First problem</dt><dd>${verdict(lesson.diagnostic, diagnostic)}</dd></div>
      <div><dt>New problem</dt><dd>${verdict(lesson.transfer, transfer)}</dd></div>
    </dl>
    <div class="actions">
      ${topic + 1 < lessons.length ? `<button class="primary" type="button" data-topic="${topic + 1}">Next concept <span aria-hidden="true">→</span></button>` : ""}
      <button class="secondary" type="button" data-topic="${topic}">Try this concept again</button>
    </div>`;
}

function renderNavigation(view) {
  document.querySelectorAll(".tabs button").forEach(button => {
    if (button.dataset.view === view) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  document.querySelector("#count").textContent = `${results.filter(Boolean).length} of ${lessons.length} complete`;
  document.querySelectorAll(".meter i").forEach((segment, index) => {
    segment.classList.toggle("filled", Boolean(results[index]));
  });
  topics.innerHTML = lessons.map(({ title, description }, index) => {
    const active = view === "lessons" && topic === index;
    return `<button type="button" class="topic" data-topic="${index}" ${active ? 'aria-current="true"' : ""}>
      <i class="picture" aria-hidden="true"></i>
      <span><strong>${title}</strong><small>${description}</small>
      <em>${results[index] ? "✓ Review" : active ? "In progress" : "Start"} »</em></span>
    </button>`;
  }).join("");
}

function showView(view, focus = true) {
  const panel = document.querySelector(view === "lessons" ? "#lesson" : "#" + view);
  for (const section of document.querySelectorAll("article > section")) {
    section.hidden = section !== panel;
  }
  renderNavigation(view);
  if (view === "notebook") renderNotes();
  if (focus) {
    panel.querySelector("h1").focus({ preventScroll: true });
    const bounds = panel.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) panel.scrollIntoView();
  }
}

function renderNotes() {
  document.querySelector("#notes").innerHTML = lessons.map((lesson, index) => {
    const record = results[index];
    return `<section class="entry"><h2>${lesson.title}</h2>
      ${record ? `<p><b>First problem</b> · ${verdict(lesson.diagnostic, record.diagnostic)}</p>
      <p><b>New problem</b> · ${verdict(lesson.transfer, record.transfer)}</p>
      <p>${lesson.model}</p>` : "<p>No results yet.</p>"}
      <button data-topic="${index}">${record ? "Try again" : "Start lesson"} »</button></section>`;
  }).join("");
}

function render(focus = false) {
  const lesson = lessons[topic];
  document.querySelector("#topic-title").innerHTML = `<b>Lesson 0${topic + 1}</b> &nbsp;/&nbsp; ${lesson.title}`;
  steps.innerHTML = stepNames.map((name, index) => `
    <li class="${index < stage ? "done" : index === stage ? "current" : ""}" ${index === stage ? 'aria-current="step"' : ""}>
      <span aria-hidden="true">${index < stage ? "✓" : index + 1}</span>${name}
    </li>`).join("");

  const views = [
    () => questionView(lesson.diagnostic),
    () => lessonView(lesson),
    () => questionView(lesson.transfer),
    () => resultView(lesson)
  ];
  activity.innerHTML = views[stage]();
  showView("lessons", focus);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.view) {
    showView(button.dataset.view);
  } else if (button.dataset.topic !== undefined) {
    if (button.classList.contains("topic") && topic === Number(button.dataset.topic) && stage < 3) {
      showView("lessons");
      return;
    }
    topic = Number(button.dataset.topic);
    stage = 0;
    example = 0;
    render(true);
  } else if (button.dataset.example !== undefined) {
    example = Number(button.dataset.example);
    for (const option of activity.querySelectorAll("[data-example]")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    document.querySelector("#model-example").innerHTML = exampleContent(lessons[topic]);
  } else if (button.hasAttribute("data-next")) {
    stage = 2;
    render(true);
  }
});

activity.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  if (!data.has("answer") || !data.has("reason")) return;
  const response = { answer: Number(data.get("answer")), reason: Number(data.get("reason")) };

  if (stage === 0) {
    diagnostic = response;
    stage = 1;
  } else {
    transfer = response;
    results[topic] = { diagnostic, transfer };
    try {
      localStorage.setItem("sliceSense.v1", JSON.stringify(results));
    } catch {
      document.querySelector("#notebook p").textContent = "Storage is unavailable. Your results last until you reload this page.";
    }
    stage = 3;
  }
  render(true);
});

render();

const ribbons = document.querySelector("#ribbons");
function resetLab() {
  ribbons.innerHTML = ["Pink", "Blue"].map((color, index) => `
    <fieldset class="ribbon">
      <legend>${color} ribbon</legend>
      <label>Length <input type="range" name="length" min="1" max="24" value="12"><output>12 cm</output></label>
      <label>Equal parts <input type="range" name="parts" min="1" max="12" value="${index ? 8 : 4}"><output></output></label>
      <label>Shaded <input type="range" name="pieces" min="0" value="3"><output></output></label>
    </fieldset>`).join("");
  updateLab();
}

function updateLab() {
  const amounts = [];
  const models = Array.from(ribbons.children, row => {
    const size = row.querySelector("[name=length]");
    const parts = row.querySelector("[name=parts]");
    const pieces = row.querySelector("[name=pieces]");
    pieces.max = parts.value;
    if (+pieces.value > +parts.value) pieces.value = parts.value;
    size.nextElementSibling.value = size.value + " cm";
    parts.nextElementSibling.value = parts.value;
    pieces.nextElementSibling.value = pieces.value;
    amounts.push(+size.value * +pieces.value / +parts.value);
    return { pair: [+pieces.value, +parts.value], size: +size.value };
  });
  const model = modelBars({
    pair: models.map(model => model.pair),
    wholes: models.map(model => model.size),
    unit: "cm"
  }, 24);
  let symbol = "=";
  if (amounts[0] > amounts[1]) symbol = "&gt;";
  if (amounts[0] < amounts[1]) symbol = "&lt;";
  const display = amounts.map(value => Number(value.toFixed(2)) === value ? value : "≈ " + value.toFixed(2));
  document.querySelector("#measure").innerHTML = `${model}
    <p>Shaded lengths</p><strong>${display[0]} cm &nbsp; ${symbol} &nbsp; ${display[1]} cm</strong>`;
}
ribbons.addEventListener("input", updateLab);
document.querySelector("#reset").addEventListener("click", resetLab);
resetLab();
