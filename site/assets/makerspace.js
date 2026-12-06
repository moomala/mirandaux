/* Info Design case study: the MDC110 Makerspace station redesign (Station #2, 3D printing).
   Content for the Info Design item in mp.js. Loaded by project.html before mp.js. */
window.MP_HERO = {
  "info-design": {
    hook: "Signs, a persona and a station website for the MDC110 Makerspace UX Lab. Three deliverables, one station: making the 3D printing station easy to use on your own.",
    cover: { src: "assets/makerspace/station2-banner.webp", alt: "Green banner reading 3D Printing, Design it, prototype it, make it real, with a printer illustration, for the MDC110 Makerspace UX Lab" }
  }
};
window.MP_CONTENT = {
  "info-design": {
    "Info Design 1": `
<div class="ms">
  <p class="k">Assignment 1 · UX205-BR Information Design · September 29, 2026</p>
  <blockquote class="ms-quote">"I really want to use the laser cutter. I just don't want to be the one who looks like he has no idea what he's doing."</blockquote>
  <p class="ms-lead">A user persona for the makerspace, and a creative brief for a laser cutter infographic that a first-time user can follow at the machine.</p>

  <h3 class="ms-h">Persona: Boppy</h3>
  <p>Boppy is a first-year User Experience Design student at Laurier Brantford. He commutes by bus from his family's home in Paris, Ontario, and works two evening shifts a week at a grocery store, so his time on campus is packed between classes and the last good bus home. In high school he made stickers and phone cases on a Cricut and loved turning a digital design into something he could hold.</p>
  <p>On his Orientation Week tour the laser cutter and 3D printers were a big part of why he felt excited about his program. He has never used any of the machines on his own. He is quiet in new places and worries about being the only one who doesn't know what he's doing. Upper-year students move around the makerspace with confidence, and asking a basic question in front of them feels like admitting he doesn't belong.</p>
  <p>In his Design Thinking course he was assigned a physical prototype: a small wayfinding sign for a campus building, cut from cardboard or acrylic. He designed a layered sign in Figma and decided to laser-cut it. His only experience was a short orientation demo. He planned to cut it in the two-hour gap between his last class and his bus.</p>
  <div class="ms-scene">
    <p class="k">What happened</p>
    <ul class="ms-list">
      <li>Two upper-year students were at the 3D printers and the lab monitor was busy, so he stood at the laser cutter for several minutes, unsure what to turn on first.</li>
      <li>The control panel was covered in small, unlabelled icons. The only instructions were a page of dense text taped to the wall.</li>
      <li>He started a cut, saw a small flame and smoke, and hit stop, not knowing this is normal. He restarted at a very low power, and the laser only scored the surface.</li>
      <li>He left with a half-finished piece of acrylic and finished the sign by hand that night. It looked nothing like his design.</li>
    </ul>
  </div>
  <p><b>What Boppy needs</b> is not more skill. He needs to feel sure of himself without asking out loud. Before he starts, he needs the correct startup order and the right settings for his material. During the cut, he needs to recognise each button and to tell normal smoke from a reason to stop. If this were shown visually, at the machine, he could finish his project in one visit and stop worrying about looking foolish.</p>

  <h3 class="ms-h">Creative brief: First Cut Signage</h3>
  <p class="k">Problem</p>
  <p>First-time users can't tell whether they are using the laser cutter correctly. The current instructions are dense text that doesn't match the machine's buttons, so nervous students guess, stop jobs that are running normally, and waste time and material.</p>
  <dl class="ms-dl">
    <div><dt>Who</dt><dd>Boppy (he/him), first-year UX Design student. Bus commuter with a part-time job and a tight schedule.</dd></div>
    <div><dt>Knows</dt><dd>Figma, a home Cricut, one orientation demo.</dd></div>
    <div><dt>Doesn't know</dt><dd>Startup order, settings, what "normal" looks like.</dd></div>
    <div><dt>Where</dt><dd>A shared, busy makerspace. The lab monitor isn't always free.</dd></div>
    <div><dt>Afraid of</dt><dd>Looking foolish in front of peers, so he avoids asking for help.</dd></div>
  </dl>
  <p class="k">Design goal</p>
  <p>Station signage: an easy-to-follow visual infographic mounted at the laser cutter. It shows what to do and what to expect, using pictures of the real buttons and parts, not just words, so a first-time user can complete a job alone.</p>
  <p class="k">Objectives</p>
  <ol class="ms-list ms-num">
    <li>Numbered startup steps in the real order of use (exhaust fan, lens height, load material, choose settings, start), each with a photo or icon of the actual button or part.</li>
    <li>A button key showing each control-panel button with a plain-language label.</li>
    <li>A "What's normal vs. stop now" panel with photos of normal smoke and small flames, beside real warning signs, and where the stop button is.</li>
    <li>A simple settings chart for each approved material.</li>
    <li>A small QR code to a short first-cut video and the lab monitor's hours.</li>
  </ol>
  <p class="k">Constraints</p>
  <ul class="ms-list">
    <li>Space: the wall beside the machine, about 24 by 36 inches.</li>
    <li>Read at arm's length, with the title visible from about 3 m.</li>
    <li>Each step understood at a glance (3 to 5 seconds) while hands are busy.</li>
    <li>Safety first: fan, fire response and stop button in the highest contrast.</li>
    <li>Large sans-serif type, strong contrast, colour never the only cue, visuals paired with short words, matte finish.</li>
  </ul>
  <p class="k">Needs and tone</p>
  <p>Before use: the startup order and the right settings for his material. During use: recognise buttons, know what normal looks like, and know when and how to stop. Throughout: get answers without asking out loud. The tone is calm and friendly, like a peer showing you the ropes: "You've got this." Safety warnings are direct but not scary.</p>
  <p class="k">Expected outcome</p>
  <p>A first-year student using the laser cutter for the first time feels confident at the machine and finishes a first cut in one visit, without asking for help, without stopping a job that is running normally, and with the right settings the first time.</p>
</div>`,

    "Info Design 2": `
<div class="ms">
  <p class="k">Assignment 2 · UX-205 · 3D Printer Maker Lab signage</p>
  <p class="ms-lead">Signs for the 3D printing station in the MDC110 Makerspace UX Lab: a lab title sign, a station title sign, a wayfinding sign, and posters integrated within the lab. Each sign is 24 by 9 inches.</p>
  <figure class="ms-fig">
    <img src="assets/makerspace/station2-banner.webp" alt="Green lab title banner reading 3D Printing and Design it, prototype it, make it real, with a printer illustration and the words Makerspace UX Lab down the side" loading="lazy">
    <figcaption>Lab title sign: the banner that names the station and the room.</figcaption>
  </figure>

  <h3 class="ms-h">Station #2 info panel</h3>
  <p>Station #2 uses a green station colour, and every poster uses the same access key so the room reads as one system:</p>
  <ul class="ms-list">
    <li><b>G = Open.</b> Pickup bins and finishing tools.</li>
    <li><b>Y = Trained.</b> Printers, with booking and first-print sign-off.</li>
    <li><b>R = Supervised.</b> Use with supervision.</li>
  </ul>
  <figure class="ms-fig">
    <img src="assets/makerspace/station2-panel.webp" alt="Station panel for Station 2, 3D Printing, with access levels, a safety box and a reset checklist" loading="lazy">
    <figcaption>Station panel: access levels, safety notes and the reset checklist, all on one board.</figcaption>
  </figure>
  <div class="ms-two">
    <div>
      <p class="k">Safety</p>
      <ul class="ms-list">
        <li>Remove the build plate before scraping. Wear safety glasses for removal and finishing.</li>
        <li>The extinguisher on the wall is electrical-only. Long prints go on a surge protector.</li>
        <li>Unattended and overnight printing follows the EHS policy posted at the station.</li>
        <li>Room-wide, hosted by Station 6: first-aid kit, PPE station, emergency procedures poster, fire alarm and emergency lighting, and a wall phone by the door.</li>
      </ul>
    </div>
    <div>
      <p class="k">Before you go</p>
      <ul class="ms-list">
        <li>Clear the build plate. Prints go to the pickup bins.</li>
        <li>Failed prints go into the scrap bin.</li>
        <li>Filament goes back into its dry box.</li>
        <li>Log print time and material on the booking sheet.</li>
      </ul>
    </div>
  </div>
</div>`,

    "Info Design 3": `
<div class="ms">
  <p class="k">Final Project, Parts A and B · UX-115-BR Information Design · Group 11</p>
  <p class="ms-lead">Part A was the physical station: a poster, a room map and a mounted sign set. Part B was the website that goes with it, tested with users and then revised.</p>

  <h3 class="ms-h">Part A: the station, in the room</h3>
  <figure class="ms-fig">
    <img src="assets/makerspace/station2-flyer.webp" alt="Station 2 poster for 3D Printing, showing a Dremel printer, the room name MDC110, the Makerspace UX Lab, what the station does, who can use it, when it is open, a key safety note and the slogan Print your creativity" loading="lazy">
    <figcaption>Station poster: what you can make, who can use it, where, when, and the key safety note, with a QR code to the station website.</figcaption>
  </figure>
  <div class="ms-two">
    <figure class="ms-fig">
      <img src="assets/makerspace/mdc110-map.jpg" alt="Map of room MDC110 with six numbered stations, each with access-level dots, a you-are-here marker, first aid, fire extinguisher and AED locations, and a legend" loading="lazy">
      <figcaption>Room map: six stations, access-level dots, and the safety equipment locations.</figcaption>
    </figure>
    <figure class="ms-fig">
      <img src="assets/makerspace/station2-room.webp" alt="Mock-up of the room wall with the room map, the lab banner and the station panel mounted above a Dremel printer" loading="lazy">
      <figcaption>In the room: the map, banner and station panel mounted at Station #2.</figcaption>
    </figure>
  </div>

  <h3 class="ms-h">Part B: the website</h3>
  <p>The site is the digital version of the station. It has six pages: <b>Home, Standard Workshop, Operation Guide, Errors and Reset, Safety, and Earn the Badge.</b> Each page covers one question a first-time user would ask at the printer: what is this, how do I set it up, what do I do when it goes wrong, and what keeps me safe.</p>
  <ul class="ms-list">
    <li><b>Standard Workshop</b> sizes the station for most users, with key dimensions (work surface height, maximum reach, clearance) and how to adjust them.</li>
    <li><b>Operation Guide</b> walks through setup in four steps: workstation, printer and interface, mounting the filament spool, and feeding filament into the extruder.</li>
    <li><b>Errors and Reset</b> lists the checks to do before leaving, plus common mistakes and how to avoid them.</li>
    <li><b>Safety</b> has a floor-marking guide (yellow station boundary, keep-clear zone in front of the extinguisher, walkway), a hazard and PPE table for filaments and cleaning supplies, and a safety video with a transcript.</li>
  </ul>

  <h3 class="ms-h">Card sort and page order</h3>
  <p>Our first page order came from our own assumptions. We tested it with a card sort, because the main navigation is sequential and the order has to make sense in a line.</p>
  <figure class="ms-fig">
    <img src="assets/makerspace/card-sort.jpeg" alt="Pink sticky notes on a dark table, each labelled with a page name: Home, Standard Workshop, Operation Guide, Errors and Reset, Safety, Earn the Badge, under a note reading Group 11 Station 2 3D Printing" loading="lazy">
    <figcaption>Card sort: the pages, sorted by participants.</figcaption>
  </figure>
  <div class="ms-two">
    <div>
      <p class="k">Before testing</p>
      <p>Home, Standard Workshop, Operation Guide, Safety, Errors and Reset, Earn the Badge.</p>
    </div>
    <div>
      <p class="k">After testing (5 participants ordered it this way)</p>
      <p>Home, Standard Workshop, Operation Guide, Errors and Reset, Safety, Earn the Badge.</p>
    </div>
  </div>
  <p>Participants expected to find safety information sooner when dealing with unknown equipment. Because the order of pages was not what we expected, we also added links to every page in the footer, so safety is one click away from anywhere.</p>

  <h3 class="ms-h">What changed after testing</h3>
  <ul class="ms-list">
    <li>Navigation links to all pages in the footer.</li>
    <li>Larger text, more space, and less repeated information.</li>
    <li>The Operation Guide was rebuilt because it repeated the same steps that came before the guide.</li>
    <li>Dense content was split up so that the page scrolls vertically and reads in a line.</li>
    <li>The poster used stippling to draw the eye. The web pages use a flatter, minimal look for readability, and keep the same colour palette so the two feel like one station.</li>
  </ul>
  <p class="k">Information architecture</p>
  <p>Digital mind map and card sorting informed the structure. The wireframe below was an early layout reference for the home page.</p>
  <figure class="ms-fig ms-small">
    <img src="assets/makerspace/wireframe.jpeg" alt="Grey line wireframe of a mobile home page with a logo and navigation bar, a headline, image placeholders, opening hours, location, a menu section and a contact section" loading="lazy">
    <figcaption>Early wireframe reference for the home page layout.</figcaption>
  </figure>
</div>`
  }
};
