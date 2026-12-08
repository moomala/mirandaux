/* ART PAGE content: everything sits on the page, grouped, most important first. Rendered by MP.category("art") -> artInline() in mp.js.
   Every image is a .lb-go button; buttons sharing a .pg parent step through together in the full-size viewer. */
(() => {
const A = "assets/work/art/", esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
const im = (f, n) => `${A}${f}-${String(n).padStart(2, "0")}.webp`;
const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const go = (s, alt, cls = "", inner = "") => `<button class="lb-go ${cls}" type="button" data-src="${s}" aria-label="Open ${esc(alt)} full size">${inner || `<img src="${s}" alt="${esc(alt)}" loading="lazy" decoding="async">`}</button>`;

/* the 2025 visual arts portfolio: [title, kind, year, pages] */
const WORKS = [
  ["“Wrong Place, Wrong Time”", "Alter-ego bust with diorama · ceramic, foam, flocking", "2024", [4, 5, 6]],
  ["“Knight of Cydonia”", "Wearable sculpture · 26 vinyl records", "2024", [7, 8, 9, 10]],
  ["Photo realistic drawing", "Mechanical pencil", "2024", [11]],
  ["“Sound of My Soul”", "Still life · acrylic, gouache, conté", "2025", [12, 13]],
  ["“Fishmonger”", "Chess set · ceramic, zebra wood, resin", "2024", [14, 15, 16]],
  ["“Jainting”: an ode to blue jeans", "Mixed media painting · 16 pairs of jeans", "2023", [17, 18]],
  ["D&D dice tea set", "Ceramic · underglaze", "2022", [19]],
  ["Jim Dine tool drawing", "Air blower gun, 1:4 · charcoal, chalk pastel", "2024", [20]],
  ["Character concepts and storybook illustration", "Digital · commissioned", "2022–24", [21]],
  ["“Fool” self portrait", "Graphite", "2023", [22]],
  ["Food painting", "Acrylic, magazine collage", "2023", [23]],
  ["Realistic portraits", "Sketchbook, from reference", "2024", [24]],
  ["Digital portrait", "Krita", "2024", [25]],
  ["Life drawing", "Oil pastel, conté", "2023–24", [26]],
  ["Concert photography", "Fujifilm FinePix S2000HD", "2024", [27]],
  ["“Unintended Host”", "Mural, 4 × 8 ft · foam clay, acrylic", "2025", [28, 29]]
];
const pf = n => im("pf", n);

const portfolio = `<section class="ar-sec" id="portfolio" aria-labelledby="h-portfolio">
  <details class="ar-fold"><summary class="ar-hd"><span class="k">01 · the main event</span><h2 class="tab-h" id="h-portfolio">Visual arts portfolio, 2025</h2>
    <span class="lede">Four years in Canterbury High School's Visual Arts program, in sixteen works. Most of them come back to the same thing: tying my love of music into my art. Pick a work to read every page of it, write-ups included.</span></summary>
  <div class="ar-works">
    <ol class="ar-list">${WORKS.map(([t, m, y, p], i) => `<li><button class="ar-row" type="button" data-t="${esc(t.replace(/[“”]/g, ""))}" data-pages="${p.map(pf).join(" ")}"><span class="ar-n">${String(i + 1).padStart(2, "0")}</span><span class="ar-t">${t}<small>${m}${p.length > 1 ? ` · ${p.length} pages` : ""}</small></span><span class="ar-y">${y}</span></button></li>`).join("")}
      <li><button class="ar-row" type="button" data-t="Visual arts portfolio, 2025" data-pages="${rng(1, 29).map(pf).join(" ")}"><span class="ar-n">★</span><span class="ar-t">The whole portfolio<small>All 29 pages, start to finish</small></span><span class="ar-y">2025</span></button></li></ol>
    <div class="pv ar-pv" role="group" aria-label="Portfolio reader" data-t="${esc(WORKS[0][0].replace(/[“”]/g, ""))}" data-pages="${WORKS[0][3].map(pf).join(" ")}"></div>
  </div>
  <blockquote class="ms-quote ar-q">“I was torn between naming it something to help others interpret my concept, versus naming something truly meaningful to myself.” <cite>On naming “Knight of Cydonia”</cite></blockquote>
</details></section>`;

const POST = [["posters", 1, "Sloth poster: Speed doesn't matter, any progress is good progress, with a crisis line"], ["posters", 2, "Tortoise poster: Speed doesn't matter, any progress is good progress, with the student wellness centre"], ["posters", 3, "Slug poster: Speed doesn't matter, any progress is good progress, with a free counselling app"]];
const posters = `<section class="ar-sec" id="posters" aria-labelledby="h-posters">
  <details class="ar-fold"><summary class="ar-hd"><span class="k">02 · graphic design</span><h2 class="tab-h" id="h-posters">Mental health posters</h2>
    <span class="lede">“Speed doesn't matter. Any progress is good progress.” A series of three, each starring a famously slow animal and pointing to a different free support for students: a crisis line, the wellness centre, and a 24/7 counselling app.</span></summary>
  <div class="pg ar-posters">${POST.map(([f, n, alt], i) => `<figure class="tact ar-poster" style="--r0:${[-2, 1, 2.5][i]}deg">${go(im(f, n), alt)}</figure>`).join("")}
    <figure class="ar-plus"><div class="tact ar-poster" style="--r0:-1.5deg">${go(im("misc", 2), "It's okay not to be okay poster with two orange birds on barbed wire and the 988 crisis line")}</div>
      <figcaption><b>Plus one</b> “It's okay not to be okay.” Two birds on barbed wire, and the 988 line along the bottom.</figcaption></figure></div>
</details></section>`;

/* photo walls on a 4-column grid; big (2×2) and tall (1×2) photos lead their list so every row fills: 11 → 16 cells, 22 → 28; wide (2×1) suits landscapes, travel adds to 40 */
const photoSet = (f, list, alt, size = {}) => list.map(i => go(im(f, i), `${alt} ${i}`, `ar-ph ${size[i] ? "ar-" + size[i] : ""}`)).join("");
/* justified rows: photos keep their own shape and share one height, so nothing is cropped and every row ends flush */
const jrow = (list, cls) => `<div class="ar-jrow ${cls}">${list.map(([n, r]) => go(im("travel", n), `Travel photo ${n}`, "ar-j").replace("<button ", `<button style="--ar:${r}" `)).join("")}</div>`;
const photos = `<section class="ar-sec" id="photography" aria-labelledby="h-photo">
  <details class="ar-fold" open><summary class="ar-hd"><span class="k">03 · photography</span><h2 class="tab-h" id="h-photo">Photography</h2></summary>
  <details class="ar-sub ar-fold"><summary><h3 class="ms-h">The White Rooms <small>concert</small></h3></summary><p>Shooting the band live, under chandeliers and stage light.</p>
    <div class="pg ar-wall ar-wr"><figure class="ar-ig">${go(im("whiterooms", 12), "The White Rooms band Instagram profile, its grid filled with my concert photos", "tact ar-ig-shot")}<figcaption><p class="k">commissioned by the band</p><p class="ar-ig-big">The White Rooms asked me to shoot their show.</p><p>They wanted photos that fit their identity, and liked them enough to post them straight to their verified Instagram page.</p></figcaption></figure>
    ${photoSet("whiterooms", [8, 1, 6, 2, 3, 4, 5, 7, 9, 10, 11], "The White Rooms concert photo", { 6: "big", 1: "tall", 8: "big" })}</div></details>
  <details class="ar-sub ar-fold"><summary><h3 class="ms-h">Kimonoir <small>brand shoot</small></h3></summary><p>A night shoot for Kimonoir's jackets, made to capture the feel of a vintage Miami night: neon signs, drive-thru windows and a tiki bar.</p>
    <div class="pg ar-wall">${photoSet("photos", [1, 2, 5, 4, 3, ...rng(6, 22)], "Kimonoir brand shoot photo", { 5: "big", 14: "big" })}</div></details>
  <details class="ar-sub ar-fold pg ar-travel"><summary><h3 class="ms-h">Travel and everyday</h3></summary>
    ${jrow([[2, .667], [9, 1.5], [5, .667]], "ar-hero")}${jrow([[18, 1.494], [20, 1.503]], "ar-hero")}${jrow([[16, 1.5], [13, 1.5]], "ar-hero")}    <div class="ar-wall">${photoSet("travel", [1, 10, 3, 4, 11, 6, 7, 12, 8, 17, 14, 19, 15, 21, 22], "Travel photo", { 10: "wide", 11: "wide", 12: "wide", 14: "wide", 15: "wide" })}</div>
    ${jrow([[23, 1.333], [24, 1.333], [25, 1.333]], "ar-framed")}</details>
</details></section>`;

const ZO = [7, 1, 2, 3, 4, 5, 6, 8];
const zine = `<section class="ar-sec" id="zine" aria-labelledby="h-zine">
  <details class="ar-fold"><summary class="ar-hd"><span class="k">04 · editorial</span><h2 class="tab-h" id="h-zine">How To: WLU Edition</h2>
    <span class="lede">A zine of tips for first-years, by a first-year: playing guitar in residence, surviving the first two weeks without spending a penny on food, and the best caffeine on the Brantford campus. Flip through it like the real thing, or see every page at once below.</span></summary>
  <div class="ar-intent"><p class="k">design intent</p><p>I wanted it to feel modern and made for a Gen Z audience, so it uses the glowy visual style that was trending at the time. It was made to be printed, so the ripped paper and graph paper anchor it in the physical medium it is. The dark colours, neon and bold graphic elements keep it feeling fresh and modern.</p></div>
  <div class="ar-book" role="group" aria-label="Zine, flip through" data-pages="${ZO.map(n => im("zine", n)).join(" ")}"></div>
  <div class="pg ar-strip" tabindex="0" role="group" aria-label="Zine pages">${ZO.map((n, i) => go(im("zine", n), `Zine page ${i + 1}`, "tact ar-page")).join("")}</div>
</details></section>`;

const tile = (s, alt, t, sub, cls = "") => `<figure class="tact ar-tile ${cls}">${go(s, alt)}<figcaption><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</figcaption></figure>`;
const design = `<section class="ar-sec" id="design" aria-labelledby="h-design">
  <details class="ar-fold"><summary class="ar-hd"><span class="k">05 · everything else</span><h2 class="tab-h" id="h-design">Design and illustration</h2><span class="lede">Commissions, concepts and marks: a character turnaround for a client, a launch poster for a creator tool, three merch concepts for my graduating class, and two logos.</span></summary>
  <div class="ar-bento">
    <div class="pg ar-top">${tile(im("misc", 3), "Arlo, a bird character in a hooded sweater and suspenders, front and back views", "Arlo · character concept commission", "Front and back turnaround", "ar-arlo")}${tile(im("misc", 1), "Collably poster: your PR, made clickable, with before and after phone screens", "Collably", "Launch poster for a creator tool", "ar-col")}</div>
    <div class="pg ar-b-c">${tile(im("misc", 4), "Ornate hand-lettered Canterbury Vis Grads 25 design with flourishes", "Vis Grads '25", "Merch concept 1")}${tile(im("misc", 7), "Line drawing of a hand reaching forward, smashing a paint tube, with vis grads 25 text", "Vis Grads '25", "Merch concept 2")}${tile(im("misc", 8), "Canterbury Visual Arts Graduates 2025 with spiky black metal lettering over a dark brush shape", "Vis Grads '25", "Merch concept 3")}</div>
    <div class="pg ar-b-d">${tile(im("misc", 5), "Black star logo made of sharp curved strokes", "My own logo", "The star on this site", "ar-mark")}${tile(im("misc", 6), "Fallunder Gnome logo: a symmetrical black mark with an eye", "Fallunder Gnome", "Logo", "ar-mark")}</div>
  </div>
</details></section>`;

const nav = `<nav class="ar-nav" aria-label="Art sections">${[["portfolio", "Portfolio"], ["posters", "Posters"], ["photography", "Photography"], ["zine", "Zine"], ["design", "Design"]].map(([h, t]) => `<a class="chip" href="#${h}">${t}</a>`).join("")}</nav>`;
window.MP_ART = nav + portfolio + posters + photos + zine + design;
})();
