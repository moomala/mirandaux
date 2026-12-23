/* DieFoundry page extras: the "How it feels" and "DieFoundry Currently" parts, the sound board and the look scrubber.
   Load after work.js (it adds to MP_CONTENT). Clicks are delegated, so it works wherever the parts are mounted. */
(() => {
const A = "assets/diefoundry/", LIVE = "https://moomala.github.io/diefoundry/";
const shot = (f, alt) => `<button class="lb-go" type="button" data-src="${A}${f}.webp" aria-label="Open this screenshot full size"><img src="${A}${f}.webp" alt="${alt}" loading="lazy" decoding="async"></button>`;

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
const METAL = [["iron", "Iron", "low and dull"], ["brass", "Brass", "a clean clack"], ["gold", "Gold", "a little brighter"], ["glass", "Glass", "high, with a ring"]];
const MOVES = [["pair", "Double", "two light taps"], ["triple", "Triple", "three taps, then a rise"], ["ko", "Knockout", "struck metal"], ["boss", "Boss arrives", "a low rumble"]];

window.MP_CONTENT["diefoundry"] = {
"How it feels": `<p class="lede">The rules fit in a minute, so the interface has to do the rest. I kept playing each build and asking one question: does this move feel as good as it should? These are the parts I pushed hardest on.</p>

<section class="fl"><h3 class="ms-h">One board, nine looks</h3>
  <p>This is the same duel in nine builds, dice for dice. Drag the slider to watch the interface find itself.</p>
  <div class="evo"><div class="evo-v">${LOOKS.map(([, n], i) => `<img src="${A}evo-${i + 1}.webp" alt="${i ? "" : "The same duel board in the look called " + n}"${i ? "" : ' class="on"'} width="480" height="987" decoding="async">`).join("")}</div>
    <div class="evo-t"><p class="k">${LOOKS[0][0]}</p><h4>${LOOKS[0][1]}</h4><p class="evo-d">${LOOKS[0][2]}</p>
      <input type="range" min="1" max="${LOOKS.length}" value="1" step="1" aria-label="Build" aria-valuetext="${LOOKS[0][1]}, ${LOOKS[0][0]}"><p class="evo-e" aria-hidden="true"><span>first demo</span><span>today</span></p></div></div></section>

<section class="fl"><h3 class="ms-h">Every metal has a voice</h3>
  <p>You should know what a die does before you read it, and that includes hearing it. Each sound is made in code by the game’s own synth. Tap to play them.</p>
  <div class="snd">${METAL.map(([k, n, d]) => `<button type="button" class="snd-b" data-sfx="${k}"><img src="${A}die-${k}.webp" alt=""><b>${n}</b><span>${d}</span></button>`).join("")}${MOVES.map(([k, n, d]) => `<button type="button" class="snd-b" data-sfx="${k}"><b>${n}</b><span>${d}</span></button>`).join("")}</div>
  <p>The music climbs with you too. The duel theme gets heavier in each act.</p>
  <div class="snd-m">${[1, 2, 3].map(a => `<button type="button" class="pill" data-track="${a}" aria-pressed="false">Play act ${a}</button>`).join("")}</div></section>

<section class="fl fl-2"><div class="fl-img">${shot("feel-knockout", "A Double knockout banner as two enemy dice are thrown off the board.")}</div>
  <div><h3 class="ms-h">Every hit lands</h3>
  <p>A knockout is the best moment in the game, so it gets everything. The struck die glows white-hot for a beat before it falls. Sparks fly in the metal’s own colour, the board that lost dice shakes, the lost points float off and struck metal rings out.</p>
  <p>On a phone you feel it as well: a short buzz for placing a die, a longer pattern for a knockout.</p></div></section>

<section class="fl"><h3 class="ms-h">Taking out what doesn’t belong</h3>
  <p>My first effect for matching two dice drew bright outlines on top of them and covered the pips. It was loud, and it looked like it came from another game. The new one adds nothing: the dice heat up like metal and their score plate gets stamped.</p>
  <div class="ba"><figure>${shot("45-first-doubles", "The first doubles effect: a bright outline and an ×2 label drawn over two matching dice.")}<figcaption><b>Before</b> Outlines and a label on top</figcaption></figure>
    <figure>${shot("47-doubles", "The redesigned doubles effect: the placed die glows hot, with nothing drawn on top.")}<figcaption><b>After</b> The dice themselves heat up</figcaption></figure></div></section>

<div class="learned">
  <article class="lc"><p class="k">Clarity</p><h3>See the move before you make it</h3><p>Every open column shows the points you’d gain, the dice you’d knock out and what it costs them. The choice stays hard, but the maths doesn’t.</p></article>
  <article class="lc"><p class="k">Colour</p><h3>Heat is you, arc is them</h3><p>Molten orange always means the player and electric blue always means the automaton, across scores, sparks, banners and rims.</p></article>
  <article class="lc"><p class="k">Motion</p><h3>Quick, until it’s earned</h3><p>Everyday interface motion stays under 300 ms. Only celebrations run longer, so a triple still feels like an event in your tenth duel.</p></article>
  <article class="lc"><p class="k">Comfort</p><h3>Turn any of it down</h3><p>There’s a volume slider, plus switches for shake, scanlines, vibration, music and sound. Reduced motion is respected, and every screen fits a small phone.</p></article>
</div>`,

"DieFoundry Currently": `<div class="ms">
  <p class="ms-lead">The game as it is right now, live in the phone on this page. You can also open it in its own tab, or keep it in your browser’s side panel.</p>
  <div class="df-go"><a class="btn solid" href="${LIVE}" target="_blank" rel="noopener">Open in new tab</a><a class="btn" href="${LIVE}DieFoundry-extension.zip">Get the browser extension</a><a class="btn" href="https://github.com/moomala/diefoundry" target="_blank" rel="noopener">See it on GitHub</a></div>
  <div class="learned">
    <article class="lc"><p class="k">Extension</p><h3>A game beside your work</h3><p>It runs in a side panel you can keep open next to your other tabs. Unzip the download, turn on Developer mode on your browser’s extensions page, choose Load unpacked and pick the folder.</p></article>
    <article class="lc"><p class="k">Publishing</p><h3>Two words to ship</h3><p>When I say “publish it”, Claude rebuilds the site and the extension from the same file and pushes them to GitHub. The phone on this page shows the live site, so it updates itself.</p></article>
  </div>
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
let song = null, songB = null;
const stop = () => { song?.pause(); if (songB) { songB.setAttribute("aria-pressed", false); songB.textContent = `Play act ${songB.dataset.track}`; } song = songB = null; };
window.MP_STOP_AUDIO = stop;   // the AI page calls this when you leave the DieFoundry tab
document.addEventListener("click", e => {
  const s = e.target.closest("[data-sfx]"), m = e.target.closest("[data-track]");
  if (s) { SFX[s.dataset.sfx](); s.getAnimations().forEach(a => a.cancel());   // the button takes the hit, like the die does
    s.animate([{ backgroundColor: "oklch(.86 .14 178 / .34)" }, {}], { duration: 420, easing: "ease-out" });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) s.querySelector("img")?.animate([{ transform: "translateY(-7px) rotate(-7deg)" }, { transform: "translateY(1px)", offset: .35 }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.23,1,.32,1)" }); }
  if (m) { const same = m === songB; stop(); if (same) return;
    song = new Audio(`${A}duel-act${m.dataset.track}.mp3`); songB = m; song.volume = .7; song.onended = stop; song.play().catch(stop);
    m.setAttribute("aria-pressed", true); m.textContent = `Stop act ${m.dataset.track}`; }
});
document.addEventListener("input", e => {
  const r = e.target; if (!r.closest(".evo")) return;
  const root = r.closest(".evo"), i = r.value - 1, [when, name, text] = LOOKS[i];
  root.querySelectorAll(".evo-v img").forEach((im, k) => { im.classList.toggle("on", k === i); im.alt = k === i ? `The same duel board in the look called ${name}` : ""; });
  root.querySelector(".k").textContent = when; root.querySelector("h4").textContent = name; root.querySelector(".evo-d").textContent = text;
  r.setAttribute("aria-valuetext", `${name}, ${when}`);
});
})();
