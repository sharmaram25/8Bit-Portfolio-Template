/* ==========================================================================
   PORTFOLIO DATA — this is the only file you need to edit.
   --------------------------------------------------------------------------
   • Every section is built from the data below. Add, remove or reorder items
     freely: lists of any length (1 job or 20, 2 games or 50) just work.
   • Delete (or empty) a whole section, e.g. `experience: []`, and both the
     section and its nav link disappear.
   • Text fields support two tiny bits of formatting:
       **bold text**         and         [link text](https://example.com)
   • Everything below is DUMMY DATA (studios, games and numbers are made up)
     so you can see how the template looks with real-world amounts of content.
   ========================================================================== */

window.PORTFOLIO = {
  /* ---- Browser tab, search engines, link previews ---------------------- */
  meta: {
    title: "Ram Sharma — Game Developer",
    description:
      "Ram Sharma is a game developer crafting tight gameplay, juicy game feel and pixel-perfect worlds in Unity, Godot and Unreal.",
  },

  /* ---- Look & feel ------------------------------------------------------ */
  theme: {
    // Main accent colour (buttons, links, highlights). Any CSS colour works.
    // Text on top of it automatically switches between dark/light for contrast.
    // Try: "#4dff88" (green) · "#5ad8ff" (cyan) · "#ffd447" (gold) · "#ff6bb0" (pink)
    accent: "#4dff88",
  },

  /* ---- You -------------------------------------------------------------- */
  profile: {
    name: "Ram Sharma",
    // Short label used for the logo in the navigation bar
    handle: "RAM_SHARMA",
    // Rotating titles under your name (one is fine too)
    roles: ["Game Developer", "Gameplay Programmer", "Pixel Art Enthusiast"],
    tagline:
      "I build games that feel **great to play** — responsive controls, satisfying feedback and worlds worth exploring. From 48-hour jam prototypes to shipped titles on Steam and Switch.",
    location: "Remote · Bengaluru, India",
    email: "ram@example.com",
    // Set to false to hide the green "available" badge
    available: true,
    availabilityText: "Open to new quests",
    // Path or URL to a photo (e.g. "images/me.jpg"). Leave empty for the pixel avatar.
    avatar: "",
    // Path or URL to your CV. Leave empty to hide the button.
    resume: "#",
  },

  /* ---- Hero stats (any number of items; numbers count up on load) ------- */
  stats: [
    { label: "Years XP", value: 6, suffix: "+" },
    { label: "Games shipped", value: 9 },
    { label: "Game jams", value: 27 },
    { label: "Players reached", value: 250000, suffix: "+" },
  ],

  /* ---- About ------------------------------------------------------------ */
  about: {
    paragraphs: [
      "Press start! I'm a game developer who's been making games since I first opened a level editor as a kid. Today I focus on **gameplay programming** and **game feel**: the tiny details that make a jump feel snappy or a hit feel heavy.",
      "I've worked across Unity, Godot and Unreal on everything from cosy puzzle games to fast-paced action platformers, shipping on PC, consoles and mobile. I love working closely with designers and artists to prototype quickly and iterate often.",
      "Outside of work you'll find me at game jams, making pixel art, contributing to open-source engine tools, or replaying the 8-bit classics that started it all.",
    ],
    // Key facts shown in the "player card" (any number of rows)
    facts: [
      { label: "Class", value: "Gameplay Programmer" },
      { label: "Engines", value: "Unity, Godot, Unreal" },
      { label: "Platforms", value: "PC, Switch, Mobile" },
      { label: "Status", value: "Open to work" },
    ],
  },

  /* ---- Skills ------------------------------------------------------------
     Group skills into categories. `level` is 0–100 and shown as a 10-block bar.
     Leave `level` out to show a skill as a simple tag instead.
  ------------------------------------------------------------------------- */
  skills: [
    {
      category: "Engines",
      items: [
        { name: "Unity", level: 94 },
        { name: "Godot", level: 86 },
        { name: "Unreal Engine", level: 72 },
        { name: "Custom / SDL", level: 60 },
      ],
    },
    {
      category: "Programming",
      items: [
        { name: "C#", level: 92 },
        { name: "C++", level: 78 },
        { name: "GDScript", level: 85 },
        { name: "HLSL / Shaders", level: 70 },
      ],
    },
    {
      category: "Game craft",
      items: [
        { name: "Gameplay systems", level: 92 },
        { name: "Game feel & juice", level: 90 },
        { name: "AI & pathfinding", level: 76 },
        { name: "Multiplayer netcode", level: 64 },
      ],
    },
    {
      category: "Also comfortable with",
      items: [
        { name: "Aseprite" },
        { name: "Blender" },
        { name: "FMOD" },
        { name: "Git / Plastic SCM" },
        { name: "Steamworks" },
        { name: "Tiled" },
        { name: "Profiling" },
      ],
    },
  ],

  /* ---- Experience (newest first; `end: ""` means "Present") ------------- */
  experience: [
    {
      role: "Senior Gameplay Programmer",
      company: "Pixelforge Studios",
      url: "https://example.com",
      location: "Remote",
      start: "Mar 2023",
      end: "",
      summary:
        "Lead gameplay programmer on an unannounced action-platformer for PC and consoles.",
      highlights: [
        "Built the character controller, combat and ability systems used across the whole game.",
        "Created designer-facing tools that cut new enemy setup time from days to hours.",
        "Profiled and optimised to a locked 60 FPS on Nintendo Switch.",
      ],
      tech: ["Unity", "C#", "DOTS", "FMOD"],
    },
    {
      role: "Game Developer",
      company: "Nimbus Games",
      url: "https://example.com",
      location: "Bengaluru, India",
      start: "Jun 2021",
      end: "Feb 2023",
      summary:
        "Shipped two mobile titles with a combined 1M+ downloads.",
      highlights: [
        "Owned core puzzle mechanics, level scripting and the in-game economy.",
        "Built a live-ops event system used for weekly content drops.",
      ],
      tech: ["Unity", "C#", "Firebase", "Addressables"],
    },
    {
      role: "Junior Programmer",
      company: "Cartridge Interactive",
      url: "",
      location: "Pune, India",
      start: "Aug 2019",
      end: "May 2021",
      summary:
        "Gameplay and UI programming on a co-op dungeon crawler released on Steam.",
      highlights: [
        "Implemented enemy AI behaviours with behaviour trees and navmesh pathfinding.",
        "Rebuilt the inventory and HUD for full controller support.",
      ],
      tech: ["Unreal Engine", "C++", "Blueprints"],
    },
    {
      role: "Indie Developer",
      company: "Self-published",
      url: "",
      location: "Remote",
      start: "2017",
      end: "2019",
      summary: "Released small games on itch.io and took part in 15+ game jams.",
      highlights: [
        "Placed top 5% in an international 48-hour game jam.",
      ],
      tech: ["Godot", "GDScript", "Aseprite"],
    },
    {
      role: "QA Tester (Intern)",
      company: "Bitwave Studio",
      url: "",
      location: "Pune, India",
      start: "2016",
      end: "2017",
      summary: "Tested mobile games, wrote bug reports and built simple test automation.",
      highlights: [],
      tech: ["Jira", "Android", "Python"],
    },
  ],

  /* ---- Projects / games --------------------------------------------------
     `image` is optional — without one a unique pixel-art cover is generated.
     `category` powers the filter buttons (they only appear with 2+ categories).
     `featured: true` adds a badge and sorts the project to the top.
  ------------------------------------------------------------------------- */
  projects: [
    {
      title: "Neon Drift",
      description:
        "A synthwave arcade racer with drift-based scoring, global leaderboards and a hand-made pixel soundtrack.",
      category: "Commercial",
      year: "2024",
      featured: true,
      image: "",
      tags: ["Unity", "C#", "Steamworks"],
      links: [
        { label: "Steam page", url: "#" },
        { label: "Trailer", url: "#" },
      ],
    },
    {
      title: "Hollow Lantern",
      description:
        "A cosy puzzle-adventure about guiding light through a haunted forest. 40 handcrafted levels.",
      category: "Commercial",
      year: "2023",
      featured: true,
      image: "",
      tags: ["Godot", "GDScript", "Switch"],
      links: [
        { label: "Play on itch.io", url: "#" },
        { label: "Trailer", url: "#" },
      ],
    },
    {
      title: "Byte Knight",
      description:
        "A tight 2D action-platformer made in 48 hours for a game jam. Ranked #12 overall out of 3,000+ entries.",
      category: "Game Jam",
      year: "2023",
      image: "",
      tags: ["Godot", "Pixel art", "48h"],
      links: [{ label: "Play in browser", url: "#" }],
    },
    {
      title: "Orbit Gardener",
      description:
        "A tiny physics game about growing plants on planets with their own gravity. Made for a jam with the theme “small world”.",
      category: "Game Jam",
      year: "2022",
      image: "",
      tags: ["Unity", "Physics", "72h"],
      links: [{ label: "Play in browser", url: "#" }],
    },
    {
      title: "Dungeon Delvers",
      description:
        "An online co-op dungeon crawler for up to four players with procedurally generated floors.",
      category: "Commercial",
      year: "2021",
      image: "",
      tags: ["Unreal", "C++", "Netcode"],
      links: [{ label: "Steam page", url: "#" }],
    },
    {
      title: "Juicy Kit",
      description:
        "An open-source Unity package of screen shake, hit-stop, squash & stretch and other game-feel effects.",
      category: "Tools",
      year: "2022",
      image: "",
      tags: ["Unity", "C#", "Open source"],
      links: [{ label: "Source", url: "#" }],
    },
    {
      title: "Tilemap Wizard",
      description:
        "A Godot editor plugin for rule-based auto-tiling and quick level blockouts.",
      category: "Tools",
      year: "2021",
      image: "",
      tags: ["Godot", "Editor tools"],
      links: [{ label: "Source", url: "#" }],
    },
    {
      title: "Shader Snacks",
      description:
        "A collection of bite-sized retro shaders — CRT, dithering, palette swaps — with live web demos.",
      category: "Tools",
      year: "2020",
      image: "",
      tags: ["HLSL", "GLSL", "WebGL"],
      links: [
        { label: "Live demos", url: "#" },
        { label: "Source", url: "#" },
      ],
    },
  ],

  /* ---- Contact ----------------------------------------------------------
     The form works out of the box by opening the visitor's email app.
     For in-page sending, create a free form at https://formspree.io (or any
     service that accepts JSON POSTs) and paste its URL into `formEndpoint`.
  ------------------------------------------------------------------------- */
  contact: {
    heading: "Got a game that needs a programmer?",
    text: "Whether it's a full-time role, a contract, a porting job or a jam team-up, drop me a message and I'll get back to you within two days.",
    formEndpoint: "",
    projectTypes: [
      "Full-time role",
      "Contract / freelance",
      "Prototype or vertical slice",
      "Porting & optimisation",
      "Tools / engine work",
      "Game jam team-up",
      "Just saying hi",
    ],
  },

  /* ---- Social links ------------------------------------------------------
     Built-in pixel icons: github, linkedin, x (or twitter), itch, discord,
     youtube, instagram, codepen, email, website, resume. Any other `icon`
     value shows the first letter of the label instead — so every platform works.
  ------------------------------------------------------------------------- */
  socials: [
    { label: "GitHub", url: "https://github.com/sharmaram25", icon: "github" },
    { label: "itch.io", url: "https://itch.io/", icon: "itch" },
    { label: "Steam", url: "https://store.steampowered.com/", icon: "steam" },
    { label: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin" },
    { label: "Discord", url: "https://discord.com/", icon: "discord" },
    { label: "YouTube", url: "https://youtube.com/", icon: "youtube" },
    { label: "Email", url: "mailto:ram@example.com", icon: "email" },
  ],

  /* ---- Footer ----------------------------------------------------------- */
  footer: {
    note: "Built with vanilla HTML, CSS & JavaScript. No engines were harmed.",
  },

  /* ---- Section titles & behaviour (optional tweaks) ----------------------
     title = big heading · file = the little "filename" above it · nav = menu label
  ------------------------------------------------------------------------- */
  sections: {
    about: { title: "About me", file: "about_me.exe", nav: "About" },
    skills: { title: "Skill tree", file: "skill_tree.json", nav: "Skills" },
    experience: { title: "Quest log", file: "experience.log", nav: "Experience" },
    projects: { title: "Game library", file: "games.dir", nav: "Games" },
    contact: { title: "Contact", file: "contact.sh", nav: "Contact" },
  },

  settings: {
    // How many items to show before a "Show more" button appears
    experienceVisible: 3,
    projectsVisible: 6,
    // Animated pixel starfield behind the hero (auto-disabled for reduced motion)
    starfield: true,
    // Arcade screen next to your name on desktop (pixel scene + your sprite)
    heroVisual: true,
    // Konami code easter egg: ↑ ↑ ↓ ↓ ← → ← → B A
    easterEgg: true,
  },
};
