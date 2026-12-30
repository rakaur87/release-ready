import { CHECKS, evaluate } from "./readiness.js";

const STORAGE_KEY = "release-ready";
const list = document.querySelector("#checks");
const verdict = document.querySelector("#verdict");
const detail = document.querySelector("#detail");

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // Storage can be blocked. The page still works, it just won't remember.
  }
}

const HEADLINES = { "no-go": "No-go", caution: "Go, with caution", go: "Go" };

function render() {
  const { status, blockers, warnings } = evaluate(done);
  document.body.dataset.status = status;
  verdict.textContent = HEADLINES[status];

  if (status === "no-go") detail.textContent = `Required checks still open: ${blockers.length}`;
  else if (status === "caution") detail.textContent = `Optional checks still open: ${warnings.length}`;
  else detail.textContent = "Every check is complete.";

  for (const box of list.querySelectorAll("input")) box.checked = done.has(box.value);
}

let done = load();

for (const check of CHECKS) {
  const row = document.createElement("li");
  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.value = check.id;
  box.addEventListener("change", () => {
    if (box.checked) done.add(check.id);
    else done.delete(check.id);
    save();
    render();
  });
  const text = document.createElement("span");
  text.textContent = check.label;
  const tag = document.createElement("small");
  tag.textContent = check.required ? "Required" : "Optional";
  label.append(box, text, tag);
  row.append(label);
  list.append(row);
}

document.querySelector("#reset").addEventListener("click", () => {
  done = new Set();
  save();
  render();
});

render();

// Show which build is live.
fetch("./version.json", { cache: "no-store" })
  .then((response) => (response.ok ? response.json() : Promise.reject()))
  .then(({ version, commit }) => {
    document.querySelector("#version").textContent = `v${version} (${commit.slice(0, 7)})`;
  })
  .catch(() => {
    document.querySelector("#version").textContent = "unknown build";
  });
