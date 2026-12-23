/* Project content for the Projects tab. Each item in mp.js whose parts are "html" pulls its part here by name.
   The work itself is shown as page images (assets/work/<project>/), rendered from the submitted PDFs, decks and docs.
   Contact details (emails, phone numbers, student IDs) were redacted when the pages were rendered. */
(() => {
const W = "assets/work/";
const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const src = (dir, prefix, n) => `${W}${dir}/${prefix}-${String(n).padStart(2, "0")}.webp`;
/* a paged document: swipe or use Back/Next, click a page to open it full size */
/* ch: optional chapters, { pageNumber: "label" }, shown as jump chips above the reader */
const doc = (title, dir, prefix, pages, note = "", ch = {}) => `<div class="pv" role="group" aria-label="${esc(title)}" data-t="${esc(title)}" data-pages="${pages.map(n => src(dir, prefix, n)).join(" ")}"${Object.keys(ch).length ? ` data-ch="${esc(Object.entries(ch).map(([n, l]) => pages.indexOf(+n) + ":" + l).join("|"))}"` : ""}>${note ? `<p class="pv-note">${note}</p>` : ""}</div>`;
/* a grid of images (cards, photos); each opens full size */
const grid = (title, items, cls = "") => `<div class="pg ${cls}" role="group" aria-label="${esc(title)}">${items.map(([s, alt]) =>
  `<button class="pg-i lb-go" type="button" data-src="${s}" aria-label="Open ${esc(alt)} full size"><img src="${s}" alt="${esc(alt)}" loading="lazy" decoding="async"></button>`).join("")}</div>`;
const fig = (s, alt, cap, cls = "") => `<figure class="ms-fig ${cls}"><button class="lb-go" type="button" data-src="${s}" aria-label="Open full size"><img src="${s}" alt="${esc(alt)}" loading="lazy" decoding="async"></button><figcaption>${cap}</figcaption></figure>`;
const steps = list => `<ol class="ps">${list.map(([k, h, body]) => `<li class="ps-s"><p class="k">${k}</p><h3 class="ms-h">${h}</h3>${body}</li>`).join("")}</ol>`;
const meta = rows => `<dl class="pm">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

window.MP_HERO = {
  "design-thinking": { hook: "Three deliverables for one real client: making Laurier's onboarding less overwhelming for new students, from interviews to a tested prototype." },
  "service-blueprint": { hook: "An independent service blueprint of a local tattoo and piercing studio, built from my own visit, from first browse to long-term healing." },
  "butterco": { hook: "Two restaurant concepts from our student UX consultancy, BUTTER Co.: a gym café redesign and Sprout Cafe, a healthy café for Laurier Brantford." },
  "makerlab-1": { hook: "Redesigning the grocery delivery box so anyone can get groceries from the door to the kitchen, then compost the box." },
  "makerlab-2": { hook: "A modular, repairable, open-source windowsill planter with a bee habitat built into its base." },
  "info-design": { hook: "A persona, a signage family and a station website for the 3D printing station in the MDC110 Makerspace UX Lab." },
  "game": { hook: "Hiraeth: a solo card game about holding on to one memory while the rest slip away." }
};

window.MP_CONTENT = {
/* ============ CAMPUS CUP: the live site in a mini browser ============ */
"campus-cup": {
"What I learned": `<p class="lede">Four skills I picked up building this, one card each. The ones tagged in the timeline are where I first used them.</p>
<div class="learned">
  <article class="lc">
    <p class="k">Firebase · step 10</p>
    <h3>A real backend: accounts, data and rules</h3>
    <p>I turned the prototype into something anyone could open from a link. Firebase handles email sign-in, and it holds the teams, predictions and comments.</p>
    <p class="lc-learn"><span class="k">what I learned</span>The rules matter as much as the code. Anyone can read the league, but only the admin account can change it, and the database rules are what enforce that.</p>
  </article>
  <article class="lc">
    <p class="k">The first site · step 01</p>
    <h3>One page, built inside Claude</h3>
    <p>The first version was a single draft board: place players on a pitch, autofill the empty spots, and see the league take shape. It ran inside a Claude artifact, so its data lived in the page.</p>
    <p class="lc-learn"><span class="k">what I learned</span>Starting with one page let me find out whether the idea was fun before I built anything real. Every later step grew out of that board.</p>
  </article>
  <article class="lc">
    <p class="k">Migrating · step 25</p>
    <h3>Moving to a new host without breaking links</h3>
    <p>I was running out of hosting credits, so I found another free host and moved the site there with a clean address. The old address got a redirect page.</p>
    <p class="lc-learn"><span class="k">what I learned</span>Old links are part of the product. Anyone who saved the old address should still land on the league. Test the redirect before you retire the old address.</p>
  </article>
  <article class="lc">
    <p class="k">Cloudflare · deploys</p>
    <h3>Publishing on every push</h3>
    <p>This portfolio deploys from GitHub to Cloudflare Pages on every push to main, and Campus Cup runs on Cloudflare too. Nothing gets uploaded by hand.</p>
    <p class="lc-learn"><span class="k">what I learned</span>A broken deploy looks exactly like a broken site, so the deploy setup is part of the project. I keep it in the repo where I can see every change.</p>
  </article>
</div>`,
"Campus Cup Currently": `<div class="ms">
  <p class="ms-lead">The site as it is right now. Click around inside the window, or open it in its own tab.</p>
  <div class="mini">
    <div class="mini-bar"><span class="mini-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="mini-url">campus-cup.playoffs.workers.dev</span><a class="pill" href="https://campus-cup.playoffs.workers.dev" target="_blank" rel="noopener">Open in new tab</a></div>
    <iframe src="https://campus-cup.playoffs.workers.dev" title="Campus Cup, live site" loading="lazy" referrerpolicy="no-referrer"></iframe>
  </div>
</div>`
},
/* ============ DESIGN THINKING ============ */
"design-thinking": {
"Design Thinking Deliverable 1": `<div class="ms">
  ${meta([["Course", "UX-100 Design Thinking"], ["Team", "ALMAN Design, 5 students"], ["Client", "Laurier student onboarding"], ["Phase", "Empathize and define"]])}
  <p class="ms-lead">Our client wanted to know where incoming students get lost between being accepted and their first class. Onboarding at Laurier is run by several departments with very little coordination, and any solution had to fit existing resources: no new jobs or hours, only reallocated ones.</p>
  ${steps([
    ["01 · Research", "Talking to students", `<p>We ran interviews on the spot and online with students from the Brantford and Waterloo campuses: 5 formal interviews, plus our own team, since we were also the users (10 people in total). The client shared their own context and an existing Laurier student journey map.</p>`],
    ["02 · Findings", "Too many emails, a hard-to-use portal", `<ul class="ms-list"><li>Most people didn't check their email until school started, and said there were too many emails without good information.</li><li>Everyone found registration and LORIS (the course registration portal) hard to navigate without help, even with the emails.</li><li>Student services were seen as kind and helpful, but the client helps upwards of 80,000 students, about 35,000 of them with onboarding.</li></ul>`],
    ["03 · Define", "Archetypes and a How Might We", `<p>We grouped what we heard into three archetypes: the <b>Overwhelmed Skimmer</b> (reads only important emails), the <b>Disconnected Newcomer</b> (reads almost nothing, misses key info like O-Week) and the <b>Adaptive Reader</b> (reads everything, still can't find course info). Our first question was how to redesign LORIS and its departmental links to make navigation more supportive across campuses.</p>`]
  ])}
  ${doc("Deliverable 1 presentation", "design-thinking", "dt1", rng(1, 11), "", { 1: "Cover", 2: "Background", 3: "Objectives", 4: "Methods", 6: "Findings", 8: "Insights", 10: "Next steps" })}
</div>`,
"Design Thinking Deliverable 2": `<div class="ms">
  ${meta([["Phase", "Ideate and prototype"], ["Method", "Mind mapping, Crazy 8s, NOW-HOW-WOW"], ["Prototype", "Low-fidelity, interactive"]])}
  <p class="ms-lead">Interviews changed our framing. We had assumed most students came from similar academic backgrounds; they didn't. So we refined the question to: <b>how might we help undergraduate students quickly navigate and prioritize important information so they can complete registration and feel prepared for their first semester?</b></p>
  ${steps([
    ["01 · Ideation", "Going wide, then narrowing", `<p>We started with a group mind map, then ran Crazy 8s to push past the obvious ideas. We sorted ideas on a NOW-HOW-WOW matrix (originality against feasibility) and into four categories: the rational choice, most likely to delight, the darling, and the long shot (a LORIS AI chatbot).</p>`],
    ["02 · Constraints", "Why we chose a classroom", `<p>Some ideas needed a moderator, which meant a new job, so they were out. The prototype had to use tools students already have. We built it as a classroom in the same format as MyLearningSpace, so testing would feel like the real thing.</p>`],
    ["03 · Low-fidelity prototype", "One place for everything", `<p>Features: a pre-semester intro meeting, contacts for departments, profs and TAs, course and minor info, monthly help meetings, an FAQ forum, a LORIS registration checklist, events and a calendar for your major. Every post shows when it was last updated, so students know the information is current.</p>`]
  ])}
  ${doc("Deliverable 2 presentation", "design-thinking", "dt2", rng(1, 11), "", { 1: "Cover", 2: "Background", 3: "User needs", 4: "Ideation", 6: "Selection", 8: "Prototype", 11: "Next steps" })}
</div>`,
"Design Thinking Deliverable 3": `<div class="ms">
  ${meta([["Phase", "Test and refine"], ["Method", "Moderated think-aloud usability tests"], ["Outcome", "Final design inside MyLearningSpace"]])}
  <p class="ms-lead">We tested the classroom prototype with moderated think-aloud sessions, looking for qualitative data: could people find their way around, and was the information useful?</p>
  ${steps([
    ["01 · What users told us", "Findings", `<ul class="ms-list"><li>Users liked the concept enough to want it moved into MyLearningSpace.</li><li>Most wouldn't attend the meetings, even though they agreed the meetings would be useful.</li><li>Conflicting results: 80% wanted one PDF with all the information; 20% wanted links spread through the content.</li></ul>`],
    ["02 · Iteration", "What we changed", `<ul class="ms-list"><li>Removed the mandatory meeting and instead promoted Laurier 101's existing meetings.</li><li>Split file content into concentrated and distributed versions, depending on the content.</li><li>Added MyDegree so the classroom can be customized per student.</li></ul>`],
    ["03 · Reflection", "We didn't need to solve everything", `<p>We realized we can't, and don't need to, solve everything with one service. Instead of overcomplicating the design, we focused on a simple solution that covers the most essential student needs.</p>`]
  ])}
  ${doc("Deliverable 3 presentation", "design-thinking", "dt3", rng(1, 22), "", { 1: "Cover", 2: "Background", 4: "User needs", 6: "Personas", 7: "Ideation", 9: "Selection", 11: "Prototype", 15: "Usability testing", 18: "Final design" })}
</div>`
},

/* ============ SERVICE BLUEPRINT ============ */
"service-blueprint": {
"The blueprint": `<div class="ms">
  ${meta([["Course", "UX-112 Service Design"], ["Type", "Independent"], ["Service", "Kreative Khaos, Brantford"], ["Completed", "April 2026"]])}
  <p class="ms-lead">I chose a tattoo and piercing studio because body modification is a service where trust decides everything. Small things, like an unenthusiastic employee on the phone, suddenly change who you trust with your body. I mapped it from my own visit: four ear lobe piercings in one appointment.</p>
  ${steps([
    ["01 · Describe the experience", "Eleven steps, with mood", `<p>From research and discovery, comparing prices, booking, ID and consent forms, preparation, the procedure, aftercare and payment, through initial and long-term healing. For each step I noted what the client does and how they feel; mood dips during price comparison and hits its lowest point during the procedure, then jumps once aftercare is explained.</p>`],
    ["02 · Stakeholders", "Who makes it happen", `<p>A stakeholder map of everyone involved, grouped by who interacts directly with clients and who supports the service behind the scenes.</p>`],
    ["03 · Blueprint", "Front of house to back of house", `<p>Each step is broken into customer actions, frontstage interactions, backstage processes (sterilizing, scheduling) and support processes (suppliers and the rules that keep the shop running).</p>`],
    ["04 · Pain points", "Three that matter most", `<p>After mapping pain points at every step, the three main ones were <b>procedure preparation</b>, <b>the procedure itself</b> and <b>initial healing</b>.</p>`],
    ["05 · Improvements", "Designing for the low points", `<ul class="ms-list"><li>Tattoo videos and time-lapses so clients know what to expect.</li><li>Healing guides and time-lapses for the weeks after.</li><li>Expanded aftercare products and branded kits.</li><li>Personalized entertainment during long tattoo sessions.</li></ul>`]
  ])}
  ${doc("Final: Independent Service Blueprint", "service-blueprint", "sb", rng(2, 26).filter(n => ![3, 5, 8, 12, 16, 20, 24].includes(n)), "",   // the step title slides are left out; their names become the chapters
    { 2: "Cover", 4: "1 · The service", 6: "2 · The experience", 9: "3 · Stakeholders", 13: "4 · Blueprint", 17: "5 · Pain points", 21: "6 · Improvements", 25: "7 · Reflection" })}
</div>`
},

/* ============ BUTTERCO ============ */
"butterco": {
"Project 1: Gym Café Redesign": `<div class="ms">
  ${meta([["Course", "UX-103 UX Strategy"], ["Team", "BUTTER Co., a student restaurant UX consultancy"], ["My role", "Visual Designer: branding, marketing, atmosphere"], ["Date", "February 2026"]])}
  <p class="ms-lead">Our first deliverable as BUTTER Co. introduced the team and redesigned the gym café. As the team's Visual Designer, I built the brand: hand-drawn logo sketches, colour palettes and the final butter-and-fork mark.</p>
  ${steps([
    ["01 · Branding", "From sketchbook to logo", `<p>I started with hand-drawn logo sketches, then explored warm butter and orange palettes and iterated the mark digitally into a slice of bread holding a B and a fork.</p>`],
    ["02 · Research", "Understanding the space", `<p>We documented the site, mapped user needs and pain points in research tables, and set a project timeline and task split.</p>`]
  ])}
  <h3 class="ms-h">Brand board</h3>
  <div class="pg bb" role="group" aria-label="BUTTER Co. brand board">${[["04", "Logo sketches in my sketchbook", "Sketchbook"], ["05-t", "First palette: four oranges from CC5803 to FFB627", "Palette, round 1"], ["06-t", "Second palette: butter yellow with black and orange", "Palette, round 2"], ["07-t", "Four bread-slice B marks with a palette strip", "First marks"], ["09-t", "B marks with a fork and spoon cut through them", "B and fork studies"], ["10-t", "The two finalist palettes, starred by the team", "Team finalists"], ["11-t", "Final bread-slice B co. mark with a crust outline", "Final mark"], ["12-t", "Final mark variant with a butter pat", "Butter pat variant"], ["13-t", "Final mark variant without the crust", "Crustless variant"], ["14-t", "Orange B with a fork and spoon, the simplified mark", "Simplified mark"]].map(([n, alt, cap]) => fig(src("butterco", "d1", n), alt, cap)).join("")}</div>
  ${doc("Deliverable 1: Gym Café Redesign", "butterco", "d1", [1, 2, 3, ...rng(15, 28)], "The logo and palette pages are on the brand board above.", { 1: "Our team", 15: "Brand sheet", 16: "Office layout", 19: "Location", 20: "Competitive analysis", 27: "Project plan" })}
</div>`,
"Interview guide": `<div class="ms">
  <p class="ms-lead">The semi-structured interview guide we used to learn how students get food on campus, what stops them eating healthy, and what they'd want from a new café.</p>
  ${doc("Interview guide", "butterco", "guide", rng(1, 2))}
</div>`,
"Project 2: Sprout Cafe": `<div class="ms">
  ${meta([["Problem", "No healthy, affordable, convenient food on the Brantford campus"], ["Concept", "Sprout Cafe, a student health café"], ["Date", "April 2026"]])}
  <p class="ms-lead">Laurier Brantford has no dining hall. Students with meal plans get seven fast-casual restaurants, so many rely on takeout. Sprout Cafe is our answer: nutrition, customization and dietary flexibility, at a student price.</p>
  <div class="pg bc-feat" role="group" aria-label="Sprout Cafe billboard">
    <div class="bc-hd"><p class="k">my main contribution</p><h3 class="ms-h">The billboard</h3>
      <p>I designed Sprout Cafe's “Coming soon” billboard: the hero items from our menu, the BUTTER Co. bread mark, and a tagline made to be read at road speed, “Focus your fuel.” Then I placed it in situ to check it at billboard scale. It got phenomenal feedback, and it was the piece that showed me what I enjoy most: balancing my visual art with UX design.</p></div>
    ${fig(W + "butterco/billboard.webp", "Sprout Cafe billboard: Fresh, affordable and made your way. Coming soon, with an iced latte, a Sprout wrap and an acai bowl", "Fig 8 · The billboard", "bc-main")}
    ${fig(W + "butterco/billboard-situ.webp", "The Sprout Cafe billboard mocked up on a roadside billboard against a blue sky", "Fig 9 · In situ", "bc-situ")}
  </div>
  ${steps([
    ["01 · Research", "Competitive analysis and interviews", `<p>We reviewed every food option on campus and existing health-food services (variety, customization, price, access), then interviewed students with our guide and scored what we heard on convenience and flexibility.</p>`],
    ["02 · Low-fidelity", "Sketching the service", `<p>We sketched the service flow and the floor plan by hand first, to get the order of service and the layout right before committing to anything polished.</p>`],
    ["03 · High-fidelity", "Service plan, menus, billboard", `<p>The sketches became a digital service flow chart and floor plan, then the drink and food menus, a billboard (shown in situ) and a commercial concept.</p>`],
    ["04 · Testing", "Usability testing plan", `<p>The report closes with our usability testing plan: its objectives and method.</p>`]
  ])}
  ${doc("Final UX Strategy Report: Sprout Cafe", "butterco", "final", [1, 2, 3, 4, ...rng(7, 12), ...rng(14, 16), ...rng(20, 38)], "The participant tables are left out to protect the people we interviewed.", { 1: "Cover", 2: "Summary", 3: "Research", 7: "Findings", 8: "Prototypes", 10: "Menus", 11: "Billboard", 14: "Appendix" })}
</div>`
},

/* ============ MAKERLAB 1 ============ */
"makerlab-1": {
"Brief": `<div class="ms">
  ${meta([["Course", "UX201 Maker Lab I"], ["Team", "Group 4, 4 students"], ["Project", "GMP1: hack the box"]])}
  <p class="ms-lead">The brief: take an everyday box and hack its configuration and use. Our group document set out the purpose and objectives for both maker projects, how we'd work together, and when we'd meet.</p>
  ${doc("Maker's Lab project doc", "makerlab", "projectdoc", rng(1, 5))}
</div>`,
"Write-up": `<div class="ms">
  <p class="ms-lead">We chose the grocery delivery box: a great concept that leaves out anyone who can't lift and carry it. The box had to improve accessibility for everyone who handles it, be eco-friendly, and still match a normal box's carrying capacity.</p>
  ${steps([
    ["01 · Hand-drawn concepts", "Sketching the original and the new box", `<p>We sketched the original box, then explored handles, wheels, straps and lids on paper.</p>${fig(W + "makerlab/ml1-sketches.webp", "Pencil sketches of the original grocery box and the new box with a handle, wheels, snaps and cut-outs, labelled Fig 1 to Fig 5", "Hand-drawn concept sketches.", "ms-tall")}`],
    ["02 · Low-fidelity options", "Three directions", `<ul class="ms-list"><li><b>Hand truck:</b> detachable box, foldable, medium function and durability.</li><li><b>Fibre strap:</b> minimal material, most eco-friendly, least durable.</li><li><b>Cooler:</b> most durable, least eco-friendly.</li></ul><p>We prototyped and compared wheels against shoulder and backpack straps: wheels need no lifting but struggle on stairs; straps work in any home but still load the back.</p>`],
    ["03 · High-fidelity concept", "Keeping the best of each", `<p>A collapsible handle for any height, a top handle in place of straps for stairs, compostable wheels on a wooden dowel, a recyclable cooler-style box, and a snap so it can't open in transit.</p>`]
  ])}
  ${doc("GMP1 project briefing and materials", "makerlab", "ml1-brief", rng(1, 2))}
</div>`,
"Reflection": `<div class="ms">
  <p class="ms-lead">My individual report. My grandmother inspired the project, and I called her during the redesign for her feedback. The part I pushed for most was making the box fully compostable: groceries come in, scraps go back in during meal prep, and the whole thing goes in the compost.</p>
  <p>The hardest problem was the lid: the suitcase handle kept getting in the way of a chest-style lid, so the box opens down the middle with cut-out handles on each side. I also had to keep us in scope when ideation drifted into redesigning the entire delivery service. Next time I'd make every wheel work and build it life-size to test with real groceries.</p>
  ${doc("Individual report on GMP1", "makerlab", "ml1-reflect", rng(1, 3))}
</div>`,
"Presentation": `<div class="ms">
  <p class="ms-lead">Our show-and-tell deck: the topic, aims, low-fidelity exploration with sketches, the high-fidelity concept, how the prototype hacks the idea of a box, and the finished model from the side, front and top.</p>
  ${doc("GMP1 show and tell", "makerlab", "ml1-pres", rng(1, 7))}
</div>`
},

/* ============ MAKERLAB 2 ============ */
"makerlab-2": {
"Write-up": `<div class="ms">
  ${meta([["Course", "UX201 Maker Lab I"], ["Team", "Group 4"], ["Project", "GMP2: critical making"]])}
  <p class="ms-lead">Cities grow upward and green space shrinks, so renters and students often have no garden. We designed a windowsill planter that turns wasted space into green space, with an optional bee habitat to support pollinators.</p>
  ${steps([
    ["01 · Objectives", "Modular, repairable, open-source", `<p>Windowsills differ, so the planter resizes. Users repair it with easy-to-find materials. The design is open-source, so no one has to buy a kit: that's DIY and maker culture, and it pushes back on planned obsolescence.</p>`],
    ["02 · Ideation", "Whiteboard sketching", `<p>A brainstorm found the core concerns, then rapid concept sketches on the whiteboard explored form and function (shown in the deck).</p>`],
    ["03 · Concept sketch", "Drawing the planter", `<p>The hand-drawn concept labels every part: modular wood paneling, a glass dome with holes to let rain in, solar panels powering heating elements, adjustable rods, the planter box, and a hollow bottom holding the bee box (with a honeycomb detail).</p>${fig(W + "makerlab/ml2-sketch.webp", "Hand-drawn sketch of the planter labelled with modular wood paneling, a glass dome with holes for rain, solar panels and heating, adjustable rods, the planter box, and a hollow bottom with a bee box", "Concept sketch of the planter and bee box.", "ms-tall")}`],
    ["04 · Prototype", "Planter above, hive below", `<p>A two-tiered wooden box: an open-top planter on the upper level and an artificial beehive in the open-bottomed lower level, sheltered by the planter's walls.</p>`]
  ])}
  ${doc("GMP2 project briefing and materials", "makerlab", "ml2-writeup", rng(1, 5))}
</div>`,
"Reflection": `<div class="ms">
  <p class="ms-lead">My individual report. The planter, and especially the bee add-on, was mostly my idea: I'm a huge plant person, and I was obsessed with bees as a kid, so losing pollinators in our cities is something I really care about.</p>
  <p>Compared with the grocery box, this one came together smoothly; most challenges were in the design itself, like swapping a heavy, breakable glass dome for recyclable plastic. At show and tell, a classmate asked what happens if someone overwaters and it leaks onto the bees. It reminded me this isn't a beginner-friendly garden, so a simpler version or an online guide would help people stick with it.</p>
  ${doc("Individual report on GMP2", "makerlab", "ml2-reflect", rng(1, 2))}
</div>`,
"Presentation": `<div class="ms">
  <p class="ms-lead">The deck walks through the topic, our critical making concepts, the social issue, early brainstorming sketches, the final concept sketch, and the built prototype from the top, side and bottom.</p>
  ${doc("GMP2 show and tell", "makerlab", "ml2-pres", rng(1, 8))}
</div>`
},

/* ============ INFO DESIGN ============ */
"info-design": {
"User persona": `<div class="ms">
  ${meta([["Course", "UX205 Information Design"], ["Deliverable", "Assignment 1: persona and creative brief"], ["Date", "September 2026"]])}
  <p class="ms-lead">Before designing anything for the makerspace, I needed to know who I was designing for. Boppy is a first-year UX student who commutes by bus, works evening shifts, and is excited about the laser cutter but scared of looking like he doesn't know what he's doing.</p>
  <p>His story walks through a first attempt that goes wrong: unlabelled buttons, dense instructions taped to the wall, a normal flame that makes him panic and stop the job. The insight is that he doesn't need more skill. He needs to feel sure of himself without asking out loud. That became the creative brief: a visual infographic at the machine, with startup steps in real order, a button key, a "normal vs. stop now" panel, a settings chart, and a QR code to a first-cut video.</p>
  ${doc("User persona story and creative brief", "info-design", "id1", rng(1, 2))}
</div>`,
"Info Design 1": `<div class="ms">
  ${meta([["Deliverable", "Assignment 2: station signage"], ["Signs", "Lab title, station, wayfinding (24 × 9 in)"]])}
  <p class="ms-lead">A family of signs for Station #2, 3D printing: a lab title sign, a station sign, and a wayfinding map of the room, all sharing one colour code and one access key.</p>
  ${steps([
    ["01 · Low-fidelity", "Sketches and the grid", `<p>I started in my sketchbook with the main poster and the station sign. I set the rules there: the station colour is green, so the posters should be too; a dark green background with white and light green type; reds and yellows only for warnings; rounded corners and a hatched background for texture. Then I sketched the room map and blocked out a grid draft to set the information hierarchy before any styling.</p>${fig(W + "info-design/id2-sketch.webp", "Sketchbook page with pencil drafts of the 3D Printing main poster and the Station 2 sign, annotated with colour and texture notes", "Sketchbook: the main poster and station sign, with colour rules.", "ms-tall")}`],
    ["02 · High-fidelity", "The final signs", `<p>The station uses green throughout. Access levels (G open, Y trained, R supervised) use colour and a letter, so colour is never the only cue. Safety and the reset checklist get their own blocks.</p>`]
  ])}
  ${doc("Process: sketches and grid, then the final signs", "info-design", "id2-process", [5, 2, 3, 4])}
  ${doc("Assignment 2 presentation", "info-design", "id2-pres", rng(1, 5))}
</div>`,
"Info Design 2": `<div class="ms">
  ${meta([["Deliverable", "Final project, part A: the remade poster"], ["Team", "Group 11, 3 students"]])}
  <p class="ms-lead">We remade the station poster to draw people in: say less with words and more with visuals. The challenge we set ourselves: how can a makerspace give users the tools to succeed, feel comfortable and stay safe at any skill level?</p>
  ${steps([
    ["01 · Low-fidelity", "Sketching the layout", `<p>I sketched the layouts in my sketchbook first: where the side column, images and info blocks sit, with black, white and a green accent.</p>${fig(W + "info-design/id3-page-sketches.webp", "Sketchbook spread with pencil wireframes showing a side column, image blocks and text areas", "Sketchbook: layout wireframes.")}`],
    ["02 · Abstraction", "Poster wireframe", `<p>We blocked out the poster as a wireframe: photo, title, the where/what/who/when, the safety note and a QR code.</p>`],
    ["03 · High-fidelity", "The final poster", `<p>A stipple effect fills negative space without adding text, the call to action sits front and centre, and the QR code leads to the station website.</p>`]
  ])}
  <div class="pg id-pair" role="group" aria-label="Part A: the final poster and its wireframe">
    ${fig(W + "info-design/id3-parta-02-t.webp", "Final 3D Printing station poster: Station 2, green duotone photo of the printer, where, what, who and when, a safety note, and Print your creativity with a QR code", "The final poster: Station #2, 3D Printing.", "id-final")}
    ${fig(W + "info-design/id3-parta-01-t.webp", "Greyscale abstraction wireframe of the poster with blocks for the photo, title, info, safety note and QR code", "<b>The abstraction.</b> Before any styling, we blocked the poster out in grey: the photo, title, the where/what/who/when, the safety note and the QR code, so the hierarchy worked before the colour went in.", "id-abs")}
  </div>
</div>`,
"Info Design 3": `<div class="ms">
  ${meta([["Deliverable", "Final project, part B: the station website"], ["Team", "Group 11, 3 students"]])}
  <p class="ms-lead">The website holds the depth a sign can't: how to use the printer, what to do when it goes wrong, how to stay safe and how to earn the badge.</p>
  ${steps([
    ["01 · Low-fidelity site map", "Mapping it by hand, then card sorting", `<p>We drew the site map by hand first: the website in the middle, with the header, footer, side bar and each page branching off, then a second sheet breaking down what goes on each page.</p><div class="ms-two">${fig(W + "info-design/id3-sitemap-sketch-1.webp", "Hand-drawn site map on paper with Website in the centre and header, footer, side bar and pages branching out", "Hand-drawn site map: the structure.")}${fig(W + "info-design/id3-sitemap-sketch-2.webp", "Hand-drawn site map on paper breaking down the content of each web page", "Hand-drawn site map: the content of each page.")}</div><p>Then we wrote each page on a sticky note and had participants sort them. Our first order put Safety before Errors and Reset; 5 participants placed Errors and Reset first, then Safety. We followed their order and added links to every page in the footer, so Safety is always one click away.</p>${fig(W + "info-design/id3-cardsort.webp", "Pink sticky notes for each page: Home, Standard Workshop, Operation Guide, Errors and Reset, Safety, Earn the Badge", "Low-fidelity site map: the card sort.")}${fig(W + "info-design/id3-wireframe.webp", "Grey line wireframe of a page layout with a navigation bar, headline, image blocks and content sections", "Early layout wireframe reference.", "ms-small")}`],
    ["02 · High-fidelity site map", "The digital mind map", `<p>The sorted order became a digital site map: header, footer, side bar and the six sub-pages with their sections.</p>${fig(W + "info-design/id3-sitemap.webp", "Digital site map of the 3D printing website with header, footer, side bar and sub-pages branching from the home page", "High-fidelity site map.")}`],
    ["03 · The website", "Six pages, one linear path", `<p>Home, Standard Workshop, Operation Guide, Errors and Reset, Safety, and Earn the Badge. The web pages are flatter and calmer than the poster, with a muted green background and sans-serif type, so dense information stays scannable.</p>`],
    ["04 · User feedback", "What changed after testing", `<ul class="ms-list"><li>Pages reordered to match the card sort, with footer links to every page.</li><li>Text re-spaced and enlarged, and redundant information cut.</li><li>The Operation Guide rebuilt, since it repeated the steps before it.</li><li>Wide content reorganized to scroll vertically.</li></ul>`]
  ])}
  ${doc("Part B: station website", "info-design", "id3-site", rng(1, 6))}
  ${doc("Part B: usability testing and reflection", "info-design", "id3-partb", [1, 2, 4, 5])}
</div>`,
"Final presentation": `<div class="ms">
  <p class="ms-lead">The design rationale brings everything together: the persona, the first signs, the remade poster and the website, and why each decision was made.</p>
  ${doc("Part C: design rationale presentation", "info-design", "id3-rationale", rng(1, 11), "", { 1: "Cover", 2: "Objectives", 3: "Concepts", 4: "Persona", 5: "Station visuals", 7: "Webpage", 9: "What we missed", 10: "Next steps" })}
  ${doc("Part C: design rationale", "info-design", "id3-rationale-doc", rng(1, 2))}
</div>`
},

/* ============ GAME ============ */
"game": {
"About the game": `<div class="ms">
  ${meta([["Course", "Game Development 2"], ["Prompt", "A game centred on the mechanic of forgetting"], ["Players", "1"], ["Contents", "51 Memory, 12 Core Memory, 12 Trauma cards"]])}
  <p class="ms-lead">The prompt was to make a game centred on the mechanic of forgetting. We chose an interpretation that is ludologically fitting: the rules themselves make you forget, so the narrative lives in what you do, not just what you read. It became a very emotional game.</p>
  ${steps([
    ["01 · The story", "Hiraeth", `<p>Hiraeth is a homesickness for a home you can't return to. You play a grandmother experiencing memory loss, trying to hold on to and complete one Core Memory (a wedding, a first meeting, a reunion) before twelve months run out.</p>`],
    ["02 · Forgetting as a rule", "Mechanics that tell the story", `<p>You can only draw when a card lets you. From month six, you must discard a card at the start of every turn. Your hand holds at most seven memories. Trauma cards shuffled into the deck go off like bombs, forcing you to discard right away. You don't choose what you forget, and that's the point.</p>`],
    ["03 · Balance", "Skill, luck and challenge", `<p>The main design work was balancing three kinds of play. <b>Skill:</b> deciding which memories to keep, when to use a card's action or keep its passive benefit, and when to swap your Core Memory. <b>Luck:</b> one shuffled deck where trauma can surface at any time. <b>Challenge:</b> a twelve-month clock, a shrinking hand and forced discards that tighten as the year goes on.</p>`]
  ])}
</div>`,
"Digital cards": `<div class="ms">
  <p class="ms-lead">All 78 card faces: Memory cards (objects like a wedding dress, a train ticket, a hospital bracelet), Trauma cards, Core Memory cards with their requirements, the symbol key, and the card backs. Click any card to see it full size.</p>
  ${grid("Digital card files", rng(1, 78).map(n => [src("game", "card", n), `Card ${n}`]), "pg-cards")}
</div>`,
"Rulebook": `<div class="ms">
  <p class="ms-lead">Setup, turn structure, special draw rules, the Core Memory system, and how you win or lose.</p>
  ${doc("Rulebook", "game", "rules", rng(1, 4))}
</div>`,
"Final photos": `<div class="ms">
  <p class="ms-lead">The finished physical game: the box, the deck, the card strips and the character piece.</p>
  ${grid("Final photos", rng(1, 19).filter(n => ![8, 10, 18].includes(n)).map(n => [src("game", "photo", n), `Final photo ${n} of the physical game`]), "pg-photos")}
</div>`
}
};
})();
