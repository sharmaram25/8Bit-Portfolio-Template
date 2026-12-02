# 🎮 8-BIT PORTFOLIO TEMPLATE

```
██████╗ ██╗████████╗    ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
╚════██╗██║╚══██╔══╝    ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
 █████╔╝██║   ██║       ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
 ╚═══██╗██║   ██║       ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
██████╔╝██║   ██║       ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
╚═════╝ ╚═╝   ╚═╝       ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ 
```

> **🕹️ A nostalgic journey through pixels and code**  
> *Crafted with ❤️ by [Ram Sharma](https://github.com/sharmaram25)*

---

## 🚀 **GAME_STATUS: READY_TO_PLAY!**

Welcome to the most **rad** 8-bit **game developer** portfolio template! This isn't just another boring portfolio - it's a **pixel-perfect arcade experience** that showcases your games and skills with retro flair and modern functionality. **Edit one file, press start, done.**

### 🎯 **DEMO & PREVIEW**

🌐 **[LIVE DEMO ➤ CLICK TO PLAY!](https://8-bit-portfolio-template.netlify.app/)**

---

## 📸 **SCREENSHOT_GALLERY.EXE**

### 🏠 **Hero Section - Game Start Screen**
![Hero Section](hero.png)
*Your name in big pixels, a typing role line, a live arcade screen and stats that count up*

### 👨‍💻 **About Section - Player Card**
![About Section](about.png)
*Your story next to a P1 player card with a pixel avatar (or your photo)*

### ⚡ **Skill Tree**
![Skills Section](skills.png)
*Skills grouped into categories with 10-block level meters*

### 🏆 **Game Library**
![Projects Section](projects.png)
*Filterable game cards, each with an auto-generated pixel landscape cover (or your own screenshot)*

### 🎮 **Footer - Game Over Screen**
![Footer Section](footer.png)
*Pixel-icon social links and the classic INSERT COIN*

### 📱 **Mobile - Handheld Mode**
<img src="mobile.png" alt="Mobile view" width="300">

---

## ⚡ **POWER-UPS_&_FEATURES**

### 💾 **One Save File**
- 📝 **All content lives in `data.js`** - name, roles, stats, skills, experience, games, socials
- 📈 **Scales with you** - 1 job or 20, 2 games or 50: lists just grow, with *Show more* buttons
- 🧹 **Empty = gone** - delete a section's data and the section *and* its nav link disappear
- 🔢 **Auto-numbered sections** - `01 // about_me.exe`, `02 // skill_tree.json`... always in order
- 🎨 **One-line theming** - set `theme.accent` and button text auto-switches dark/light for contrast

### 🎨 **Visual Effects**
- 🕹️ **Arcade screen hero** - CRT scanlines, a pixel hero sprite, HUD and blinking PRESS START
- 🌌 **Pixel starfield** - a canvas that pauses when off-screen to save battery
- 🏔️ **Generated pixel covers** - every game without a screenshot gets its own unique landscape
- ⚡ **Glitch title** - RGB-split glitch on load and on hover
- 📦 **Hard pixel shadows** - buttons that *press down* like real arcade buttons

### 🎮 **Interactive Elements**
- 🧭 **Sticky nav** with active-section highlight and an XP-bar scroll progress line
- 📱 **Mobile menu** - full-screen, closes on tap, Escape or outside click
- 🗂️ **Game filters** - category chips appear automatically when you have 2+ categories
- 📊 **Animated counters** & **level meters** that power up as you scroll
- 📨 **A contact form that actually works** - opens the visitor's email app, or posts to Formspree (or any JSON endpoint)
- 📋 **Copy-email button** and friendly toasts

### 🛠️ **Technical Specs**
- ⚡ **Vanilla HTML, CSS & JS** - no frameworks, no build step, works straight from `index.html`
- ♿ **Accessible** - semantic HTML, skip link, keyboard focus styles, ARIA labels, `prefers-reduced-motion` support
- 👀 **Readable** - pixel font for headings, crisp mono font for reading; every text colour passes WCAG AA (4.5:1+)
- 🚀 **Fast** - no loading screen, no per-frame DOM thrashing, lazy images, passive scroll listeners
- 🔒 **Safe** - all data is HTML-escaped before rendering

### 🎊 **Easter Eggs**
- 🕹️ **Konami Code support** - Try: ↑↑↓↓←→←→BA
- 🌈 **Rainbow mode** - Hidden visual surprises

---

## 🎮 **INSTALLATION_&_SETUP**

### **Method 1: Quick Start** ⚡
```bash
# Clone the arcade
git clone https://github.com/sharmaram25/8Bit-Portfolio-Template.git

# Enter the game world  
cd 8Bit-Portfolio-Template

# Launch in your browser
# Simply open index.html or use a local server
```

### **Method 2: Download & Play** 📦
1. 📥 **Download ZIP** from the GitHub repository
2. 📂 **Extract** to your desired location  
3. 🌐 **Open** `index.html` in your browser
4. 🎮 **Start customizing** your portfolio!

---

## 🔧 **CUSTOMIZATION_GUIDE**

### **💾 Step 1: Edit `data.js` (that's it, really)**
Everything on the page comes from one file. Open `data.js`, replace the dummy data and refresh:
```js
window.PORTFOLIO = {
  profile: {
    name: "Your Name",
    handle: "YOUR_NAME",                 // logo in the nav bar
    roles: ["Game Developer", "Tech Artist"],
    email: "you@example.com",
    avatar: "",                          // "images/me.png" or leave empty for the pixel avatar
  },
  stats:      [{ label: "Games shipped", value: 9 }],
  skills:     [{ category: "Engines", items: [{ name: "Unity", level: 90 }] }],
  experience: [{ role: "Gameplay Programmer", company: "Studio", start: "2023", end: "" }],
  projects:   [{ title: "My Game", category: "Game Jam", links: [{ label: "Play", url: "https://..." }] }],
  socials:    [{ label: "itch.io", url: "https://you.itch.io", icon: "itch" }],
};
```

### **🎨 Colors & Theme**
Pick your power-up colour in `data.js`:
```js
theme: { accent: "#4dff88" }   // try #5ad8ff · #ffd447 · #ff6bb0
```
Want to go deeper? All colours, fonts and spacing are CSS variables at the top of `style.css`.

### **📝 Handy Tricks**
- ✍️ Text supports `**bold**` and `[links](https://...)`
- 🏷️ Skills without a `level` show as tags instead of meters
- ⭐ `featured: true` pins a game to the top with a badge
- 🖼️ Add `image: "images/my-game.png"` to use a real screenshot as a game cover
- 🔗 Social icons built in: `github`, `itch`, `discord`, `linkedin`, `x`, `youtube`, `instagram`, `codepen`, `email`, `website`, `resume` - anything else shows its first letter
- 🙈 Hide a section by emptying it (`experience: []`), tweak *Show more* limits in `settings`
- 📨 Paste a [Formspree](https://formspree.io) URL into `contact.formEndpoint` for in-page form sending

### **🔍 SEO & Link Previews**
Update the `<title>` and `<meta>` tags at the top of `index.html` too - search engines read those before any JavaScript runs.

---

## 📁 **FILE_STRUCTURE**

```
8Bit-Portfolio-Template/
├── 💾 data.js             # YOUR CONTENT - the only file you need to edit
├── 🏠 index.html          # Page structure + SEO meta tags
├── 🎨 style.css           # All the visual magic (design tokens up top)
├── ⚡ script.js           # The engine that renders data.js & runs interactions
├── 📸 *.png               # README screenshots
└── 📖 README.md           # You are here!
```

---

## 🌟 **CONTRIBUTING_&_SUPPORT**

### **🤝 Want to Level Up This Project?**
1. 🍴 **Fork** the repository
2. 🌿 **Create** a feature branch: `git checkout -b feature/awesome-addition`
3. 💾 **Commit** your changes: `git commit -m 'Add awesome feature'`
4. 📤 **Push** to branch: `git push origin feature/awesome-addition`  
5. 🎯 **Submit** a Pull Request

### **🐛 Found a Bug?**
Open an issue on GitHub with:
- 🔍 **Description** of the problem
- 🖥️ **Browser** and version  
- 📱 **Device** information
- 🔄 **Steps to reproduce**

---

## 🏆 **ACHIEVEMENTS_&_CREDITS**

### **🎖️ Built With**
- 💝 **Love & Passion** for retro gaming
- ☕ **Lots of Coffee** and late-night coding sessions
- 🎮 **Inspiration** from classic arcade games
- 🎨 **Modern web technologies** with vintage aesthetics

### **👨‍💻 Creator**
**Ram Sharma** - *Full-Stack Pixel Wizard*
- 🐙 **GitHub**: [@sharmaram25](https://github.com/sharmaram25)  
- 🌐 **Portfolio**: [Live Demo](https://8-bit-portfolio-template.netlify.app/)
- 💼 **LinkedIn**: Connect for collaborations!

### **🎉 Special Thanks**
- 🕹️ Classic arcade games for inspiration
- 🎨 8-bit art community
- 💻 Open source community
- 🚀 Everyone who uses and improves this template

---

## 📜 **LICENSE_&_USAGE**

```
MIT License - Feel free to use, modify, and distribute!

🎮 GAME OVER - Thanks for playing!
👾 Ready to create something awesome? Fork this repo and make it yours!
🌟 Don't forget to star ⭐ if you enjoyed this retro journey!
```

---

## 🎯 **FINAL_BOSS_CHALLENGE**

**Can you add these features?**
- 🔊 8-bit background music toggle
- 🏆 Achievement system for visitors  
- 🎨 Theme switcher for visitors (the accent colour is already one line in `data.js`!)
- 📱 PWA support for mobile installation
- 🌙 Dark/Light mode toggle (keeping the retro feel)

---

<div align="center">

### **🎮 PRESS_START_TO_CONTINUE**

**[⭐ STAR THIS REPO](https://github.com/sharmaram25/8Bit-Portfolio-Template) | [🚀 LIVE DEMO](https://8-bit-portfolio-template.netlify.app/) | [📝 ISSUES](https://github.com/sharmaram25/8Bit-Portfolio-Template/issues)**

```
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
▓                                                ▓
▓    THANKS FOR VISITING THE 8-BIT UNIVERSE!    ▓  
▓            MADE WITH ❤️ & PIXELS              ▓
▓                                                ▓
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
```

</div>
