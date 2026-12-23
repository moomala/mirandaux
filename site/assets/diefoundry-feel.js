/* DieFoundry page extras: the "How it feels", "DieFoundry Currently" and "What I learned" parts, the sound board, the music player and the nine looks slider.
   Load after work.js (it adds to MP_CONTENT). Clicks are delegated, so it works wherever the parts are mounted. */
(() => {
const A = "assets/diefoundry/", LIVE = "https://moomala.github.io/diefoundry/";
/* the same duel, dice for dice, in nine builds */
const LOOKS = [
  ["Dec 14 · 4:09 pm", "Warm wood", "The first demo. Rounded dice, slab lettering and a lot of brown."],
  ["Dec 14 · 4:30 pm", "Pixels and ASCII", "Chunky square dice, a pixel font and a robot drawn in text characters."],
  ["Dec 14 · 4:35 pm", "A real palette", "Purple-black, with coral edges for them and mint edges for you."],
  ["Dec 14 · 9:26 pm", "Achromatic", "Everything goes grey except the dice, so the dice are all you look at."],
  ["Dec 14 · 9:49 pm", "CRT glass", "Scanlines, rounded glass and a teal glow. The world gets its colour back, quietly."],
  ["Dec 15 · 1:46 am", "A living foundry", "Cast metal plates, glowing number tubes and gears turning behind the board."],
  ["Dec 15 · 4:00 am", "Heat and arc", "Orange is always you, electric blue is always them. Each column previews your move."],
  ["Dec 15 · 7:47 pm", "The control room", "Every panel is either a glass screen or iron hardware, never both."],
  ["Dec 22", "Today", "The same rules and the same board, with nothing left that doesn’t belong."],
];
/* the slider's rail, in characters like the hero's graph: a + at each of the nine builds, evenly spaced dashes between them */
const rail = LOOKS.map((_, i) => `<i style="--i:${i / (LOOKS.length - 1)}">+</i>`).join("") + LOOKS.slice(1).map((_, i) => `<span class="evo-g" style="--i:${i / (LOOKS.length - 1)}">${"<b>-</b>".repeat(6)}</span>`).join("");
/* every die in the game: [picture, name, what it does, landing sound]. Only iron, gold and glass land with a sound of their own; the game gives the rest brass's */
const DICE = [
  ["brass", "Brass", "the foundry standard"], ["iron", "Iron", "can’t be knocked out", "iron"], ["gold", "Gold", "faces can reach 7", "gold"], ["glass", "Glass", "rolls high, but shatters", "glass"], ["copper", "Copper", "its knockouts spread"],
  ["mirror", "Mirror", "copies the last die"], ["cog", "Cog", "turns its column up"], ["thorn", "Thorn", "feeds on knockouts"], ["ouro", "Ouroboros", "grows as you break dice"], ["d4", "d4", "gunmetal, rolls 1 to 4"],
  ["d6", "d6", "blued steel, rolls 1 to 6"], ["d8", "d8", "copper, rolls 1 to 8"], ["d10", "d10", "verdigris, rolls 1 to 10"], ["d12", "d12", "brass, rolls 1 to 12"], ["d20", "d20", "pewter, rolls 1 to 20"],
];
const MOVES = [["pair", "Double", "two light taps"], ["triple", "Triple", "three taps, then a rise"], ["ko", "Knockout", "struck metal"], ["boss", "Boss arrives", "a low rumble"]];

/* the soundtrack: [file in diefoundry/music/, name, seconds]. The game composes it live; these are recordings of it */
const SONGS = [
  ["Menus", [["01-main-menu", "Main menu", 95], ["02-act-and-ending-screens", "Act and ending screens", 62]]],
  ["The descent", [["03-map-act-1", "Map, Act 1", 45], ["04-map-act-2", "Map, Act 2", 44], ["05-map-act-3", "Map, Act 3", 49], ["09-before-the-forgemaster", "Before the Forgemaster", 36]]],
  ["Duels", [["06-duel-act-1", "Duel, Act 1", 39], ["07-duel-act-2", "Duel, Act 2", 38], ["08-duel-act-3", "Duel, Act 3", 36]]],
  ["Bosses", [["10-boss-golem", "The Furnace Golem", 79], ["11-boss-baron", "Baron Lodestone", 80], ["12-boss-widow", "The Rust Widow", 45], ["13-boss-poly-engine", "The Polyhedral Engine", 47], ["14-boss-inverter", "The Inverter", 64], ["15-boss-assayer", "The Assayer", 42], ["16-boss-boilerheart", "Boilerheart", 53]]],
  ["Final boss", [["17-boss-forgemaster-1", "The Forgemaster", 80], ["18-boss-forgemaster-2", "The Clockwork Forgemaster", 72], ["19-boss-forgemaster-3", "The Molten Forgemaster", 65]]],
];
const icon = `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path class="pl" d="M4 2.2v11.6a.6.6 0 0 0 .9.5l9.3-5.8a.6.6 0 0 0 0-1L4.9 1.7a.6.6 0 0 0-.9.5z"/><path class="pa" d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z"/></svg>`;
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

window.MP_CONTENT["diefoundry"] = {
"How it feels": `<p class="lede">The rules fit in a minute, so the interface has to do the rest. I kept playing each build and asking one question: does this move feel as good as it should? These are the parts I pushed hardest on.</p>

<section class="fl"><h3 class="ms-h">One board, nine looks</h3>
  <p>This is the same duel in nine builds, dice for dice. Drag the slider to watch the interface find itself.</p>
  <div class="evo"><div class="evo-v">${LOOKS.map(([, n], i) => `<img src="${A}evo-${i + 1}.webp" alt="${i ? "" : "The same duel board in the look called " + n}" width="480" height="987" decoding="async">`).join("")}</div>
    <div class="evo-t"><div><p class="k">${LOOKS[0][0]}</p><h4>${LOOKS[0][1]}</h4><p class="evo-d">${LOOKS[0][2]}</p></div>
      <div class="evo-c"><div class="evo-k"><span class="evo-a" aria-hidden="true"><span class="evo-b">${rail}</span><span class="evo-f">${rail}</span><b class="evo-h">[o]</b></span><input type="range" min="1" max="${LOOKS.length}" value="1" step="any" aria-label="Build" aria-valuetext="${LOOKS[0][1]}, ${LOOKS[0][0]}"></div>
        <div class="evo-s" aria-hidden="true">${LOOKS.map((_, i) => `<button type="button" tabindex="-1" data-look="${i + 1}"${i ? "" : ' aria-current="true"'}><img src="${A}evo-${i + 1}.webp" alt="" width="480" height="987" decoding="async"></button>`).join("")}</div></div></div></div></section>

<section class="fl"><h3 class="ms-h">Every die, by look and sound</h3>
  <p>You should know what a die does before you read it. All fifteen look different at a glance. Iron, gold and glass land with a sound of their own, and the rest share brass’s clean clack. It’s all made in code by the game’s own synth, so press any of them to hear it.</p>
  <div class="snd"><p class="k">Dice</p><div class="snd-d">${DICE.map(([k, n, d, s = "brass"]) => `<button type="button" class="snd-b" data-sfx="${s}"><img src="${A}die-${k}.webp" alt="" width="144" height="144">${icon}<b>${n}</b><span>${d}</span></button>`).join("")}</div>
    <p class="k">Moves</p><div class="snd-m">${MOVES.map(([k, n, d]) => `<button type="button" class="snd-b" data-sfx="${k}">${icon}<b>${n}</b><span>${d}</span></button>`).join("")}</div></div></section>

<section class="fl"><h3 class="ms-h">Hear the whole soundtrack</h3>
  <p>${SONGS.reduce((n, [, l]) => n + l.length, 0)} pieces, with themes that get heavier with each act as you descend deeper into the foundry. Every boss has its own, so you know who you’re up against before they move.</p>
  <div class="sg">${SONGS.map(([g, l]) => `<div><p class="k">${g}</p><ul>${l.map(([f, n, s]) => `<li><button type="button" data-song="${f}" data-secs="${s}" aria-pressed="false">${icon}<b>${n}</b><time>${clock(s)}</time><i aria-hidden="true"></i></button></li>`).join("")}</ul></div>`).join("")}</div></section>

<div class="learned">
  <article class="lc"><p class="k">Clarity</p><h3>See the move before you make it</h3><p>Every open column shows the points you’d gain, the dice you’d knock out and what it costs them. The choice stays hard, but the maths doesn’t.</p></article>
  <article class="lc"><p class="k">Colour</p><h3>Heat is you, arc is them</h3><p>Molten orange always means the player and electric blue always means the automaton, across scores, sparks, banners and rims.</p></article>
  <article class="lc"><p class="k">Motion</p><h3>Quick, until it’s earned</h3><p>Everyday interface motion stays under 300 ms. Only celebrations run longer, so a triple still feels like an event in your tenth duel.</p></article>
  <article class="lc"><p class="k">Comfort</p><h3>Turn any of it down</h3><p>There’s a volume slider, plus switches for shake, scanlines, vibration, music and sound. Reduced motion is respected, and every screen fits a small phone.</p></article>
</div>`,

"DieFoundry Currently": `<div class="df-now"><div>
    <p class="lede">The game as it is right now. Play it here, or open it in its own tab. This is the live site, so it updates whenever I publish a change.</p>
    <div class="df-go"><a class="btn" href="${LIVE}" target="_blank" rel="noopener">Open in new tab</a><a class="btn" href="${LIVE}DieFoundry-extension.zip">Get the browser extension</a><a class="btn" href="https://github.com/moomala/diefoundry" target="_blank" rel="noopener">See it on GitHub</a></div>
    <article class="lc"><p class="k">Extension</p><h3>Keep it beside your work</h3><p>It also runs in a side panel you can keep open next to your other tabs. Unzip the download, turn on Developer mode on your browser’s extensions page, choose Load unpacked and pick the folder.</p></article>
  </div>
  <div class="phone"><iframe src="${LIVE}" title="DieFoundry, the live game" loading="lazy" referrerpolicy="no-referrer"></iframe></div>
</div>`,

"What I learned": `<p class="lede">Four lessons, and where each one came from.</p>
<div class="learned">
  <article class="lc"><p class="k">Playtesting · step 35</p><h3>Test it where people will play it</h3><p>My phone caught the choppy animations, cut-out music and hidden lives a desktop never would.</p></article>
  <article class="lc"><p class="k">Polish · step 47</p><h3>Feedback should belong to its world</h3><p>Neon outlines hid the dice, so I took them out and let the metal heat up instead.</p></article>
  <article class="lc"><p class="k">Extension · step 40</p><h3>The container changes the experience</h3><p>A popup closes when you click away. A side panel stays open, and a phone-sized game already fit.</p></article>
  <article class="lc"><p class="k">Publishing · step 46</p><h3>Make shipping the easy part</h3><p>I decide when it’s ready. One “publish it” updates the site and the extension from the same file.</p></article>
</div>`
};

/* ---- the game's own sound effects, ported from its synth (index.html, SFX) ---- */
let AC, MG, NB;
function audio() {
  if (!AC) { AC = new AudioContext(); MG = AC.createGain(); MG.gain.value = .5; const c = AC.createDynamicsCompressor(); MG.connect(c); c.connect(AC.destination);
    NB = AC.createBuffer(1, Math.floor(AC.sampleRate * .6), AC.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (AC.state === "suspended") AC.resume();
  return AC;
}
const env = (g, t, a, d, v) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
function tone(f, { type = "square", at = 0, a = .004, d = .12, v = .2, f2 } = {}) { const c = audio(), t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d); env(g, t, a, d, v); o.connect(g); g.connect(MG); o.start(t); o.stop(t + a + d + .05); }
function hiss({ at = 0, a = .002, d = .06, v = .25, f = 2000, q = 1, type = "bandpass" } = {}) { const c = audio(), t = c.currentTime + at, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
  s.buffer = NB; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); b.Q.value = q; env(g, t, a, d, v); s.connect(b); b.connect(g); g.connect(MG); s.start(t, Math.random() * .4); s.stop(t + a + d + .05); }
const place = k => { hiss({ d: .045, v: .28, f: 1400 * k, q: 2 }); tone(150 * k, { type: "triangle", d: .1, v: .26, f2: 90 * k }); };
const pair = n => { [880, 1412, 1760].slice(0, n).forEach((f, i) => tone(f, { type: "triangle", at: i * .06, d: .3 + i * .04, v: .07 - i * .02 })); hiss({ d: .03, v: .12, f: 2500 }); };
const SFX = {
  iron: () => place(.7), brass: () => place(1), gold: () => place(1.25), glass: () => { place(1.7); tone(2500, { type: "sine", at: .01, d: .3, v: .05 }); },
  pair: () => pair(2), triple: () => { pair(3); [392, 523, 659, 784].forEach((f, i) => tone(f, { at: .2 + i * .06, d: .12, v: .07 })); },
  ko: () => { [523, 784, 1187, 1590].forEach((f, i) => tone(f * (1 + Math.random() * .012), { type: "triangle", d: .55 - i * .09, v: .1 })); hiss({ d: .12, v: .28, f: 3200, q: .8 }); tone(392, { at: .1, d: .18, v: .06, f2: 196 }); },
  boss: () => { tone(72, { type: "sawtooth", d: .65, v: .2, f2: 40 }); hiss({ d: .55, v: .22, f: 320, q: .7, type: "lowpass" }); },
};
const LASTS = { glass: 380, pair: 420, triple: 620, ko: 620, boss: 740 };   // ms
/* one player: pressing a song plays it, pressing it again pauses, and it picks up where it left off */
let song = null, songId = "";
const paint = () => document.querySelectorAll("[data-song]").forEach(b => { const on = b.dataset.song === songId;
  b.setAttribute("aria-pressed", on && !song.paused);
  if (b.dataset.secs) b.style.setProperty("--at", on ? Math.min(1, song.currentTime / b.dataset.secs) : 0); });
const stop = () => { if (!song) return; song.pause(); songId = ""; paint(); };
function hear(id) {
  if (id === songId) return song.paused ? song.play().catch(stop) : song.pause();
  if (!song) { song = new Audio(); song.volume = .7; song.onended = stop; song.onplay = song.onpause = song.ontimeupdate = paint; }
  songId = id; song.src = `${A}music/${id}.mp3`; paint(); song.play().catch(e => { if (e.name !== "AbortError") stop(); });   // AbortError: another song was picked first
}
window.MP_STOP_AUDIO = stop;   // the AI page calls this when you leave the DieFoundry tab
document.addEventListener("click", e => {
  const s = e.target.closest("[data-sfx]"), m = e.target.closest("[data-song]");
  if (s) { SFX[s.dataset.sfx]();
    s.classList.add("on"); clearTimeout(s._t); s._t = setTimeout(() => s.classList.remove("on"), LASTS[s.dataset.sfx] || 320);   // the icon shows pause for as long as it sounds
    s.getAnimations().forEach(a => a.cancel());   // the button takes the hit, like the die does
    s.animate([{ backgroundColor: "oklch(.86 .14 178 / .34)" }, {}], { duration: 420, easing: "ease-out" });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) s.querySelector("img")?.animate([{ transform: "translateY(-7px) rotate(-7deg)" }, { transform: "translateY(1px)", offset: .35 }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.23,1,.32,1)" }); }
  if (m) hear(m.dataset.song);
  const l = e.target.closest("[data-look]"); if (l) turn(+l.dataset.look);
});
/* the nine looks: the picture follows the slider between builds, then settles on the nearest one. at: what's drawn, to: where it's heading */
let at = 1, to = 1, held = false, raf = 0, shown = 0;
const evo = () => document.querySelector(".evo");
function draw() {
  const root = evo(), r = root.querySelector("input"), n = LOOKS.length, f = Math.floor(at), mix = Math.min(1, Math.max(0, (at - f - .25) * 2)), i = Math.round(at) - 1;   // a quick blend halfway, so each build stays sharp
  root.querySelectorAll(".evo-v img").forEach((im, k) => { im.style.opacity = k === f - 1 ? 1 : k === f ? mix : 0; });
  if (!held) r.value = at;
  r.parentNode.style.setProperty("--p", (r.value - 1) / (n - 1));
  if (i === shown) return; shown = i;
  const [when, name, text] = LOOKS[i];
  root.querySelector(".k").textContent = when; root.querySelector("h4").textContent = name; root.querySelector(".evo-d").textContent = text; r.setAttribute("aria-valuetext", `${name}, ${when}`);
  root.querySelectorAll(".evo-v img").forEach((im, k) => { im.alt = k === i ? `The same duel board in the look called ${name}` : ""; });
  root.querySelectorAll("[data-look]").forEach((b, k) => k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
}
const step = () => { const d = to - at; at = Math.abs(d) < .004 ? to : at + d * .38; draw(); raf = at === to ? 0 : requestAnimationFrame(step); };
const run = () => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) { at = to; return draw(); } raf ||= requestAnimationFrame(step); };
const turn = i => { held = false; to = Math.max(1, Math.min(LOOKS.length, i)); run(); };
document.addEventListener("input", e => { if (!e.target.closest(".evo")) return; held = true; to = +e.target.value; run(); });
document.addEventListener("change", e => { if (e.target.closest(".evo")) turn(Math.round(e.target.value)); });
/* swipe the picture: it follows the finger (one picture width per build), then settles on the nearest one. A short flick still moves one build */
let sw = null;
document.addEventListener("pointerdown", e => { const v = e.target.closest(".evo-v"); if (v && !e.button) sw = { x: e.clientX, y: e.clientY, at: Math.round(to), w: v.offsetWidth, on: false }; });
document.addEventListener("pointermove", e => { if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
  if (!sw.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; } if (Math.abs(dx) < 8) return; sw.on = true; }   // a vertical move is a scroll, not a swipe
  held = false; to = Math.max(1, Math.min(LOOKS.length, sw.at - dx / sw.w)); run(); });
document.addEventListener("pointerup", e => { const s = sw; sw = null; if (!s?.on) return; let i = Math.round(to); if (i === s.at && Math.abs(e.clientX - s.x) > 30) i -= Math.sign(e.clientX - s.x); turn(i); });
document.addEventListener("pointercancel", () => { if (sw?.on) turn(Math.round(to)); sw = null; });
document.addEventListener("keydown", e => { if (!e.target.matches?.(".evo input")) return;   // step="any" has no keyboard steps of its own
  const i = { ArrowRight: Math.round(to) + 1, ArrowUp: Math.round(to) + 1, ArrowLeft: Math.round(to) - 1, ArrowDown: Math.round(to) - 1, Home: 1, End: LOOKS.length }[e.key];
  if (i !== undefined) { e.preventDefault(); turn(i); } });
})();
