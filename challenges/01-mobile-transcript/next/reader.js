const get = id => document.getElementById(id);
const audio = document.querySelector("audio");
const format = value => Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2, "0");
const processing = new URLSearchParams(location.search).get("state") === "processing";
get("processing").hidden = !processing;
document.querySelector(".tools").hidden = processing;
if (processing) get("find").disabled = true;

function render() {
  const query = get("query").value.trim().toLowerCase();
  const section = get("segments");
  section.replaceChildren();
  let matches = 0;
  if (processing) return;
  for (const turn of SAMPLE) {
    const position = turn.text.toLowerCase().indexOf(query);
    if (query && position < 0) continue;
    matches++;
    const article = document.createElement("article");
    article.dataset.start = turn.start;
    const row = document.createElement("div");
    row.className = "by";
    const name = document.createElement("span");
    name.className = "person";
    const initial = document.createElement("span");
    initial.className = "initial";
    initial.setAttribute("aria-hidden","true");
    initial.textContent = turn.speaker[0];
    name.append(initial, turn.speaker);
    const jump = document.createElement("button");
    jump.className = "seek";
    jump.textContent = format(turn.start);
    jump.setAttribute("aria-label", "Play " + turn.speaker + " at " + format(turn.start));
    jump.addEventListener("click", async () => {
      audio.currentTime = turn.start;
      try { await audio.play(); } catch { get("speaker").textContent = "Audio unavailable"; }
      sync();
    });
    row.append(name, jump);
    const p = document.createElement("p");
    if (query) {
      const mark = document.createElement("mark");
      mark.textContent = turn.text.slice(position, position + query.length);
      p.append(turn.text.slice(0, position), mark, turn.text.slice(position + query.length));
    } else p.textContent = turn.text;
    article.append(row, p);
    section.append(article);
  }
  get("count").textContent = !query ? "" : matches ? matches + (matches === 1 ? " matching passage" : " matching passages") : "No matching passages. Try a shorter phrase.";
  sync();
}
function sync() {
  const time = audio.currentTime;
  const turn = SAMPLE.filter(t => t.start <= time).at(-1);
  for (const el of document.querySelectorAll("article")) el.dataset.current = String(!!turn && !audio.ended && Number(el.dataset.start) === turn.start);
  get("clock").textContent = format(time);
  if (turn && !audio.error) get("speaker").textContent = turn.speaker + (audio.paused ? " · paused" : " · speaking");
}
function search(open) {
  get("search").hidden = !open;
  get("find").setAttribute("aria-expanded",String(open));
  document.body.classList.toggle("searching", open);
  if (open) get("query").focus();
  else { get("query").value = ""; render(); get("find").focus(); }
}
get("find").onclick = () => search(get("search").hidden);
get("close").onclick = () => search(false);
get("query").oninput = render;
get("search").onsubmit = event => event.preventDefault();
document.addEventListener("keydown",event => { if (event.key === "Escape" && !get("search").hidden) search(false); });
for (const event of ["timeupdate","play","pause","seeked","ended"]) audio.addEventListener(event, sync);
audio.addEventListener("error", () => { get("speaker").textContent = "Audio unavailable · transcript still readable"; });
render();
