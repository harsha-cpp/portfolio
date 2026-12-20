export type Script = { quips: string[]; facts: string[] }

export const TOFU_SCRIPTS: Record<string, Script> = {
  home: {
    quips: [
      "Hi, I'm {name}, the designer. {friend} handles the backend. Scroll and we'll each tell you what we see.",
      "Back at the top. The name is set in Pixelify Sans, the same blocky pixels I'm made of.",
      "The top again. Those orange chips under the name are live sites harsha built. Go poke them.",
      "Hello again. One accent colour on this whole site: orange. Same as me. I checked.",
    ],
    facts: [
      "Three fonts run this site: Geist for reading, Geist Mono for code, and Pixelify Sans for headings.",
      "The site uses exactly one accent colour. When only important things are orange, your eye finds them first.",
      "The squares under the desk are Conway's Game of Life. Move your cursor over them and you drop a glider that walks off on its own.",
      "The sidebars are a shade darker than the middle, so the content sits on a lit stage.",
    ],
  },
  work: {
    quips: [
      "The things harsha built. One short line each, and the details fold open when you ask.",
      "See the flow drawn as boxes on one line? A whole architecture you can read in a second.",
      "OpenLinear's interface is a kanban board. Move a card and an agent swarm picks it up.",
      "The result numbers are big and orange on purpose. They're the first thing your eye should land on.",
    ],
    facts: [
      "Folding rows are called progressive disclosure: the short version first, the rest only when you want it.",
      "Every row has the same shape: one line, a flow, a result, a stack. Once you've read one, you can scan the rest.",
      "A good diagram leaves things out. Each flow here only shows the path a request takes, nothing else.",
    ],
  },
  experience: {
    quips: [
      "Where harsha has worked. Each role leads with what changed, not the job title.",
      "Tap a role and it unfolds, same as the work rows. Learn the pattern once, use it everywhere.",
      "Netts Mobility, at the bottom, is where harsha designed 20+ screens for an EV product. My kind of job.",
    ],
    facts: [
      "When two sections behave the same way, people stop thinking about the interface and read the content.",
      "Leading with impact works like a headline: you get the point even if you stop reading there.",
      "Designing 20+ screens means designing a system first: shared spacing, colours and parts, or it falls apart by screen five.",
    ],
  },
  approach: {
    quips: [
      "How harsha builds. Six defaults, each with a receipt next to it.",
      "Every rule links to the project where it was used. Show, don't tell.",
      "A checklist section. Good design is mostly saying no to shortcuts, so this counts.",
    ],
    facts: [
      "A default is a decision made once, so you don't have to make it under pressure. Designers do the same with grids.",
      "The little proof chips are a pattern: a claim, then evidence right beside it. It builds trust fast.",
    ],
  },
  activity: {
    quips: [
      "A year of commits drawn as squares. Brighter square, busier day.",
      "This grid speaks the same pixel language as the rest of the site. And me.",
      "Hover a square. Each one remembers its day.",
    ],
    facts: [
      "A heatmap turns thousands of numbers into one shape you can read at a glance.",
      "Brightness is great for showing 'how much': you can compare two squares without reading a single number.",
    ],
  },
  stack: {
    quips: [
      "The toolbox. Backend first, but Figma, Tailwind and Framer Motion are in here too. My corner.",
      "Every logo is drawn at the same size, so no tool shouts louder than the others.",
      "Hover a tool and it tells you how many projects used it.",
    ],
    facts: [
      "Equal-size icons make a list of very different tools feel like one family.",
      "Figma is where screens get designed before anyone writes code. Prototypes there are clickable.",
      "Framer Motion is a React animation library. The springy bits on this site come from it.",
    ],
  },
  contact: {
    quips: [
      "End of the page. One clear next step: say hi.",
      "The contact section. No maze, no form with twelve fields.",
      "You made it to the bottom. Good endings are short.",
    ],
    facts: [
      "A good ending gives exactly one obvious next step. Two buttons is a choice, ten is a chore.",
      "Just above this, harsha rebuilt three SaaS sites by hand. Hover one and watch me get excited.",
    ],
  },
  "/projects": {
    quips: ["Every project on one shelf.", "The full project list, same row design as the home page."],
    facts: ["Reusing the home page's row design here means you already know how to read this page."],
  },
  "/uses": {
    quips: ["harsha's desk and tools. Good setup.", "The workspace page."],
    facts: ["A /uses page is part portfolio, part shopping list. People love seeing someone's tools."],
  },
  "/now": {
    quips: ["What harsha is up to right now.", "The now page. Very current."],
    facts: ["A /now page is a tiny habit with big charm: one page that says what someone cares about today."],
  },
  "/colophon": {
    quips: ["The colophon! How the site was made. This is my favourite page.", "Fonts, colours and tools. All the secrets."],
    facts: ["\"Colophon\" comes from book printing: a note at the end about the typefaces and how the book was made."],
  },
  "/changelog": {
    quips: ["Everything that changed on this site.", "The site's diary, newest first."],
    facts: ["A changelog is design history too. You can watch a site find its style."],
  },
  "/guestbook": {
    quips: ["The guestbook! Sign it. We read every entry.", "Leave a note for harsha."],
    facts: ["A guestbook is an old web tradition from the 90s. Little bit of nostalgia, on purpose."],
  },
  elsewhere: {
    quips: ["A different page. We followed you here.", "Still us. We come along to every page."],
    facts: [],
  },
}

const backend = (facts: string[]): Script => ({ quips: [], facts })

export const GOPHER_SCRIPTS: Record<string, Script> = {
  home: backend([
    "Click either of us and we jump. Our menus have snacks, and we play catch.",
    "I'm a Go gopher. Go is the language harsha writes most backends in: fast, simple and very good at doing many things at once.",
    "Press Cmd+K (or Ctrl+K) to search the whole site from anywhere.",
  ]),
  work: backend([
    "An agent swarm is several coding agents working in parallel, each in its own git worktree, so they never step on each other.",
    "A queue lets the API say \"got it\" right away and do the slow work later, in a worker.",
    "OCR turns pictures of text into real text a program can read.",
    "A case study is the story behind a project: why it exists, how it works and what was traded off.",
  ]),
  experience: backend([
    "A founding engineer is the first engineer at a startup: they build the product before there is a team.",
    "A migration is a versioned change to the shape of a database. Each one has to work on live data.",
    "Observability means you can tell what a running system is doing from its logs, metrics and traces.",
  ]),
  approach: backend([
    "Idempotent means doing something twice has the same effect as doing it once. That's what makes retries safe.",
    "An outbox is a local list of things still to send. If the network drops, nothing is lost: it sends later.",
    "An audit log records who did what and when. Hash-chained means nobody can quietly edit the past.",
    "Infrastructure as code means servers are described in files and created by tools, not clicked together by hand.",
  ]),
  activity: backend([
    "Each square is one day. A stronger colour means more contributions that day.",
    "A pull request is a change proposed to someone else's code. \"Merged\" means the maintainers accepted it.",
    "Encore is a framework for building backends in Go and TypeScript. A fix merged there helps everyone using it.",
    "\"Upstream\" is the original project. Merging upstream means the fix reaches everyone who uses it.",
  ]),
  stack: backend([
    "Go compiles to one small binary, so deploying it is mostly copying a single file.",
    "Redis keeps data in memory, so it's used for caches and queues where speed matters.",
    "PostgreSQL is a relational database: data lives in tables that can reference each other.",
    "CI/CD is automation that tests and deploys the code every time it changes.",
    "Docker packs an app with everything it needs, so it runs the same on any machine.",
  ]),
  contact: backend([
    "Cal.com is a scheduling tool: pick a free slot and it lands straight in harsha's calendar.",
    "There are more pages in the sidebar next to us: Workspace, Now, Colophon and Changelog.",
  ]),
  "/projects": backend(["Each project page is a case study: the why, the how and the tradeoffs."]),
  "/uses": backend(["A /uses page lists the hardware and software someone works with every day."]),
  "/now": backend(["A /now page says what someone is focused on at this point in their life, not their whole history."]),
  "/colophon": backend(["This site runs on Cloudflare Workers, so pages are served from a data centre close to you."]),
  "/changelog": backend(["A changelog is a dated list of what changed, newest first. Like git log, but for humans."]),
  "/guestbook": backend(["Every guestbook entry is a row in a database. Yours could be next."]),
  elsewhere: backend([]),
}

export type PetId = "tofu" | "gopher"

export type Lines = Record<
  | "pet"
  | "tickle"
  | "fed"
  | "full"
  | "hungry"
  | "play"
  | "tooHungry"
  | "grab"
  | "drop"
  | "home"
  | "nap"
  | "wake"
  | "dark"
  | "light"
  | "palette"
  | "music"
  | "fast"
  | "rename"
  | "nothingNew"
  | "musings",
  string[]
>

export type Persona = {
  id: PetId
  defaultName: string
  storeKey: string
  sessionKey: string
  narrates: boolean
  chattiness: number
  scripts: Record<string, Script>
  lines: Lines
}

export const TOFU: Persona = {
  id: "tofu",
  defaultName: "Tofu",
  storeKey: "rail-pet-v2",
  sessionKey: "rail-pet-session",
  narrates: true,
  chattiness: 0.3,
  scripts: TOFU_SCRIPTS,
  lines: {
    pet: [
      "Hehe. Perfectly centred.",
      "That's the spot. Ease-out, please.",
      "Again! With a little spring this time.",
      "I like you. Great taste in cursors.",
      "Boing! Squash and stretch.",
      "Wheee. That was 60 frames per second.",
      "I felt that in every one of my pixels.",
      "Ooh, good hover state.",
    ],
    tickle: ["Okay okay, too many layers!", "Hahaha stop, you're messing up my kerning!", "So many clicks! I need a moodboard break."],
    fed: ["Nom. Very on-brand.", "Delicious. Ten out of ten pixels.", "Crunchy, like a good drop shadow.", "Thank you! That one had nice colours.", "Mmm. Tastes like orange. My favourite."],
    full: ["I'm at full opacity. Maybe later.", "No room left. I'd overflow my frame.", "If I eat more I'll need a bigger artboard."],
    hungry: ["Running low on colour. Snack?", "I'm fading to 50% opacity over here.", "Snack time? My palette is looking grey."],
    play: ["Ta-da! Keyframed that.", "Did you see the easing on that?", "Storyboarded it first.", "Nailed it. Motion design!"],
    tooHungry: ["No snack, no motion.", "I can't animate on an empty tummy."],
    grab: ["Whoa, you're dragging my layer!", "Careful, I'm not a vector, I'll get blurry!", "Up we go. Moving the artboard?"],
    drop: ["Snapped to the grid.", "Nice composition.", "Good placement. Rule of thirds.", "New layout. I like it."],
    home: ["Back in my frame.", "Home. Aligned and everything."],
    nap: ["Low-power mode. Dimming my pixels.", "Nap time. Wake me if someone opens Figma."],
    wake: ["Mmh? I'm up. Was I in the mockup?", "Oh! You're back.", "Good nap. Dreamt in gradients."],
    dark: ["Dark mode! The orange really pops now.", "Ooh, night mode. Very moody palette."],
    light: ["Light mode. Very paper, very print.", "Bright! Good for checking contrast."],
    palette: ["A command palette. Designers love those.", "Cmd+K. Keyboard first, very slick."],
    music: ["Ooh, music. I'm animating to the beat.", "Good tune. Feels like a design sprint."],
    fast: ["Whoa, slow down! You're skipping the good layouts.", "You scroll fast. I have short legs."],
    rename: ["{name}. Great name, great typography.", "I'm {name} now. Updating the brand guide."],
    nothingNew: ["That's all my notes on this part.", "Out of design notes here. Try another section."],
    musings: [
      "Every pixel of me sits on a grid. I'm very well aligned.",
      "I'd add more whitespace. I always want more whitespace.",
      "The orange on this site is the same orange as me. Coincidence? No. Design.",
      "Try moving your cursor over the squares under the desk. They come alive.",
      "Good design is invisible. I, however, am very visible.",
      "I'm thinking about kerning. I'm always thinking about kerning.",
      "If I were a font, I'd be Pixelify Sans. Oh wait.",
      "Somewhere, a designer is nudging a box one pixel left. Respect.",
    ],
  },
}

export const GOPHER: Persona = {
  id: "gopher",
  defaultName: "Gopher",
  storeKey: "rail-gopher-v1",
  sessionKey: "rail-gopher-session",
  narrates: false,
  chattiness: 0.2,
  scripts: GOPHER_SCRIPTS,
  lines: {
    pet: [
      "200 OK.",
      "Ack received.",
      "Hehe. Low latency affection.",
      "Again! I'm idempotent, it's safe.",
      "Boing! Zero allocations.",
      "I like you. Strongly typed.",
      "That spawned a goroutine of joy.",
    ],
    tickle: ["Rate limit! Rate limit!", "429, too many pets!", "Okay okay, backpressure!"],
    fed: ["Nom. Fully cached.", "Delicious. Committed to disk.", "Crunchy, like a good unit test.", "Thanks! The garbage collector says hi."],
    full: ["Buffer full. Try later.", "I'm at capacity. Please queue the snack."],
    hungry: ["My heap is empty. Snack?", "Running on empty. Panic imminent."],
    play: ["Ta-da! Compiled first try.", "Shipped it.", "Did you see? Concurrency.", "Benchmarked that one."],
    tooHungry: ["No snacks, no tricks. That's the contract.", "Out of memory for tricks."],
    grab: ["Whoa, live migration!", "Careful, I'm a single instance!", "Moving regions!"],
    drop: ["Deployed to a new region.", "Rollout complete.", "New home, same uptime."],
    home: ["Back on localhost.", "Home sweet home server."],
    nap: ["Scaling to zero for a bit.", "Going idle. Wake me on a request."],
    wake: ["Cold start... okay, I'm up.", "Request received. I'm awake."],
    dark: ["Dark mode. Like a server room.", "Lights out. Logs on."],
    light: ["Too bright. Who opened the data center?", "Daylight. My logs look different."],
    palette: ["Search index warmed up.", "Cmd+K. Indexed and ready."],
    music: ["Good beat. Steady, like a health check.", "This tune has excellent uptime."],
    fast: ["Slow down, I'm buffering.", "Too many requests per second!"],
    rename: ["{name}. Record updated.", "Renamed to {name}. Migration applied."],
    nothingNew: ["That's all I've got on this part. Next section?", "Cache empty for this section."],
    musings: [
      "I dream in goroutines.",
      "if err != nil { return err }. Words to live by.",
      "Somewhere, a cron job is running. Good for it.",
      "Tabs or spaces? gofmt decides. I'm at peace.",
      "If a request lands in an empty queue, does it make a sound?",
      "I'm blue because I'm cool under load.",
    ],
  },
}

export const FRIEND_LINES: Record<PetId, Record<"jealous" | "fedOther" | "grabbedOther" | "far" | "napOther" | "wakeOther" | "copy" | "reunited", string[]>> = {
  tofu: {
    jealous: ["Hey, pet me too!", "I'm also very pettable. Great proportions."],
    fedOther: ["Save me a crumb, {friend}!", "Is there one for me? Any colour is fine."],
    grabbedOther: ["Where are you taking {friend}?!", "Bring {friend} back in one piece!"],
    far: ["Come back, {friend}! The composition feels off.", "{friend}? It's lonely over here."],
    napOther: ["Shh. {friend} is napping.", "{friend} is asleep. Inside voices."],
    wakeOther: ["Morning, {friend}!", "{friend}'s up!"],
    copy: ["Me too! With better easing.", "Watch this, {friend}!"],
    reunited: ["Reunited! Balanced layout again.", "Hi again, {friend}!"],
  },
  gopher: {
    jealous: ["My turn? I'm also pettable.", "Pets are a shared resource, you know."],
    fedOther: ["Did you cache one for me?", "Save me a bite, {friend}."],
    grabbedOther: ["Hey, that's my friend!", "Careful with {friend}!"],
    far: ["{friend}, come back. Latency is high over there.", "Come back, {friend}!"],
    napOther: ["Shh. {friend} scaled to zero.", "{friend} is napping. Lowering my log level."],
    wakeOther: ["Morning, {friend}. Cold start?", "There you are, {friend}."],
    copy: ["Replicating that.", "Same trick, second instance."],
    reunited: ["Back in the same cluster!", "Together again, {friend}."],
  },
}

export const FRIENDSHIP_LEVELS = [
  { at: 0, name: "new friends" },
  { at: 15, name: "buddies" },
  { at: 40, name: "best friends" },
  { at: 80, name: "inseparable" },
]

export const DIALOGUES: { level: number; lines: [PetId, string][] }[] = [
  { level: 0, lines: [["tofu", "This button needs two more pixels of padding."], ["gopher", "This query needs an index."], ["tofu", "We both just want things to feel fast."]] },
  { level: 0, lines: [["gopher", "Users never see my work."], ["tofu", "They feel it. A fast page is a well-designed page."]] },
  { level: 0, lines: [["tofu", "What's a goroutine?"], ["gopher", "A tiny thread. I can run thousands at once."], ["tofu", "I can barely run one animation."]] },
  { level: 0, lines: [["gopher", "I made the API 40ms faster."], ["tofu", "I made the loading state nicer, so nobody minds the other 40."]] },
  { level: 0, lines: [["tofu", "Why are you blue?"], ["gopher", "Why are you orange?"], ["tofu", "Brand colour. Obviously."]] },
  { level: 0, lines: [["tofu", "How fast was this page?"], ["gopher", "{stats}"], ["tofu", "Is that fast?"], ["gopher", "That's fast."]] },
  { level: 0, lines: [["tofu", "The cursor's back."], ["gopher", "Act natural."]] },
  { level: 1, lines: [["tofu", "Can I redesign your logs?"], ["gopher", "They're structured JSON."], ["tofu", "So that's a no."]] },
  { level: 1, lines: [["gopher", "if err != nil..."], ["tofu", "...show a friendly empty state?"], ["gopher", "...return err. But I like yours."]] },
  { level: 1, lines: [["tofu", "I'd round those corners."], ["gopher", "I'd round those timestamps to UTC."]] },
  { level: 1, lines: [["gopher", "I wrote a migration today."], ["tofu", "I wrote a style guide."], ["gopher", "So we both told people what shape things should be."]] },
  { level: 2, lines: [["tofu", "Best friends?"], ["gopher", "Strongly consistent best friends."], ["tofu", "Pixel-perfect best friends."]] },
  { level: 2, lines: [["gopher", "If I crash, will you restart me?"], ["tofu", "Every time. And I'll design you a nice error page."]] },
  { level: 2, lines: [["gopher", "What do you dream about?"], ["tofu", "Bezier curves. You?"], ["gopher", "Zero-downtime deploys."]] },
  { level: 3, lines: [["gopher", "We've been up together a long time."], ["tofu", "Five nines of friendship."], ["gopher", "Six, if you count naps."]] },
  { level: 3, lines: [["tofu", "If this site goes down, I'm staying."], ["gopher", "Same. You design the outage page, I'll fix the outage."]] },
]

export const LEVEL_UP: [PetId, string][] = [
  ["tofu", "{friend}, I think we're {level} now."],
  ["gopher", "Confirmed. Writing it to disk."],
]

export const BUMP_LINES: Record<PetId, [string, string][]> = {
  tofu: [
    ["Oops! Didn't see you there, {friend}.", "Collision detected. No data lost."],
    ["Sorry! I misjudged the spacing.", "Two pixels of padding next time, please."],
    ["Bonk. Just checking you're still here, {friend}.", "Health check passed."],
    ["Oh! We overlapped.", "Merge conflict. I'll resolve it."],
  ],
  gopher: [
    ["Sorry, {friend}. Race condition.", "Watch the margins!"],
    ["Oops. My bad, I retried that step.", "Personal space, {friend}! Ten pixels minimum."],
    ["Bump. Didn't mean to.", "You broke my alignment, {friend}."],
    ["Excuse me. Routing around you.", "Thank you. Gutters exist for a reason."],
  ],
}

export const GO_LINES = ["That's me! Well, my language.", "Go! That's where I'm from.", "Did someone say Go?", "Oh, Go. Excellent taste.", "Go spotted. Feeling seen."]
export const GO_WAKE_LINES = ["Did someone say Go?!", "Mmh? Go? I'm up!"]
export const GO_TEASE_LINES = ["Calm down, {friend}.", "Here we go again.", "Yes, yes, it's your language."]

export const DESIGN_LINES = ["Ooh, design! My department.", "That's my side of the studio.", "Now we're talking. Interfaces!", "Look at that spacing. Chef's kiss.", "Pixels and motion. My favourite things."]
export const DESIGN_WAKE_LINES = ["Did someone say design?!", "Mmh? Figma? I'm up!"]
export const DESIGN_TEASE_LINES = ["Here comes the design talk.", "Yes, {friend}, it's very pretty.", "Calm down, {friend}. It's just padding."]

export const DESK_LINES = {
  start: [["gopher", "Back to work. Someone has to ship."], ["tofu", "I'll review the UI while you type."]] as [PetId, string][],
  done: ["Shipped. Back to my spot.", "Deployed. Tests green.", "Merged. Time for a break."],
  busy: ["Not now, I'm mid-deploy!", "One sec, compiling."],
}

export const CATCH_LINES = {
  start: ["Catch, {friend}!", "Think fast, {friend}!", "Heads up, {friend}!"],
  end: ["Good game!", "Again tomorrow?", "Great arm, {friend}."],
  asleep: ["{friend} is asleep. Catch later.", "Shh, {friend} is napping. No catch right now."],
  drop: ["Butterfingers.", "Oops. Dropped it."],
}
