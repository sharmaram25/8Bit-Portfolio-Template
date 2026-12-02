/* ==========================================================================
   8-Bit Portfolio Engine
   Renders everything from window.PORTFOLIO (data.js) and wires up the
   interactions. You shouldn't need to edit this file to make the site yours.
   ========================================================================== */
(() => {
    'use strict';

    const DATA = window.PORTFOLIO || {};
    const SETTINGS = Object.assign(
        { experienceVisible: 3, projectsVisible: 6, starfield: true, easterEgg: true },
        DATA.settings
    );
    const SECTION_DEFAULTS = {
        about: { title: 'About me', file: 'about_me.exe', nav: 'About' },
        skills: { title: 'Skill tree', file: 'skill_tree.json', nav: 'Skills' },
        experience: { title: 'Quest log', file: 'experience.log', nav: 'Experience' },
        projects: { title: 'Projects', file: 'projects.dir', nav: 'Projects' },
        contact: { title: 'Contact', file: 'contact.sh', nav: 'Contact' },
    };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* ----------------------------------------------------------------------
       Helpers
    ---------------------------------------------------------------------- */
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
    const hasText = (v) => typeof v === 'string' && v.trim().length > 0;

    const esc = (str = '') =>
        String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

    const safeUrl = (url = '') => (/^\s*(javascript|data|vbscript):/i.test(url) ? '#' : url);
    const isExternal = (url = '') => /^https?:\/\//i.test(url);
    const linkAttrs = (url) => {
        const href = esc(safeUrl(url || '#'));
        return isExternal(url)
            ? `href="${href}" target="_blank" rel="noopener noreferrer"`
            : `href="${href}"`;
    };

    /** Escapes text, then allows **bold** and [links](url). */
    const fmt = (str = '') =>
        esc(str)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => `<a ${linkAttrs(url)}>${text}</a>`);

    const plain = (str = '') => String(str).replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

    const hashString = (str) => {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    };

    const seededRandom = (seed) => () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const formatNumber = (n) =>
        n >= 10000
            ? new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
            : Math.round(n).toLocaleString('en');

    /* ----------------------------------------------------------------------
       Pixel art: icons, avatar and generated project covers
    ---------------------------------------------------------------------- */
    const ICONS = {
        github: [
            '....####....',
            '..########..',
            '.##.####.##.',
            '.##......##.',
            '##........##',
            '##........##',
            '##........##',
            '###......###',
            '.#.#....###.',
            '.##.....###.',
            '..##....##..',
            '....#..#....',
        ],
        linkedin: [
            '.##########.',
            '############',
            '##.#########',
            '############',
            '##.##....###',
            '##.##.###.##',
            '##.##.###.##',
            '##.##.###.##',
            '##.##.###.##',
            '##.##.###.##',
            '############',
            '.##########.',
        ],
        x: [
            '##........##',
            '.##......##.',
            '..##....##..',
            '...##..##...',
            '....####....',
            '.....##.....',
            '.....##.....',
            '....####....',
            '...##..##...',
            '..##....##..',
            '.##......##.',
            '##........##',
        ],
        email: [
            '############',
            '##........##',
            '#.#......#.#',
            '#..#....#..#',
            '#...#..#...#',
            '#....##....#',
            '#..........#',
            '#..........#',
            '############',
        ],
        website: [
            '....####....',
            '..##.##.##..',
            '.#..#..#..#.',
            '.#..#..#..#.',
            '############',
            '#...#..#...#',
            '#...#..#...#',
            '############',
            '.#..#..#..#.',
            '.#..#..#..#.',
            '..##.##.##..',
            '....####....',
        ],
        codepen: [
            '........##....',
            '........##....',
            '..##...##.##..',
            '.##....##..##.',
            '##....##....##',
            '##....##....##',
            '.##..##....##.',
            '..##.##...##..',
            '....##........',
            '....##........',
        ],
        youtube: [
            '.############.',
            '##############',
            '#####.########',
            '#####..#######',
            '#####...######',
            '#####...######',
            '#####..#######',
            '#####.########',
            '##############',
            '.############.',
        ],
        instagram: [
            '.##########.',
            '#..........#',
            '#........#.#',
            '#...####...#',
            '#..#....#..#',
            '#..#....#..#',
            '#..#....#..#',
            '#..#....#..#',
            '#...####...#',
            '#..........#',
            '#..........#',
            '.##########.',
        ],
        gamepad: [
            '..##########..',
            '.############.',
            '###.######.###',
            '##...####.#.##',
            '###.######.###',
            '##############',
            '#####....#####',
            '####......####',
            '.##........##.',
        ],
        discord: [
            '..##....##..',
            '.##########.',
            '############',
            '############',
            '###..##..###',
            '###..##..###',
            '############',
            '############',
            '.###....###.',
            '..#......#..',
        ],
        resume: [
            '.#######....',
            '.#.....##...',
            '.#.....#.#..',
            '.#.....####.',
            '.#........#.',
            '.#.####...#.',
            '.#........#.',
            '.#.######.#.',
            '.#........#.',
            '.#.######.#.',
            '.#........#.',
            '.##########.',
        ],
    };
    const ICON_ALIASES = {
        twitter: 'x', mail: 'email', web: 'website', globe: 'website', portfolio: 'website',
        blog: 'website', link: 'website', cv: 'resume', code: 'codepen',
        itch: 'gamepad', 'itch.io': 'gamepad', game: 'gamepad', games: 'gamepad',
        playstore: 'gamepad', gamejolt: 'gamepad',
    };

    const AVATAR = {
        rows: [
            '................',
            '.....hhhhhh.....',
            '...hhhhhhhhhh...',
            '..hhhhhhhhhhhh..',
            '..hhhhhhhhhhhh..',
            '..hhsssssssshh..',
            '..hssssssssssh..',
            '.shssewssewsshs.',
            '.shsseesseesshs.',
            '..hssssssssssh..',
            '...ssssmmssss...',
            '....ssssssss....',
            '.....SSSSSS.....',
            '...aaaaSSaaaa...',
            '..aaaaaaaaaaaa..',
            '.aaaaaaaaaaaaaa.',
        ],
        palette: {
            h: '#6b4a32', s: '#f0c09a', S: '#cf9a72', e: '#14161c',
            w: '#ffffff', m: '#b5563e', a: 'var(--accent)',
        },
    };

    /** Full-body player sprite used in the hero arcade screen. */
    const SPRITE = {
        rows: [
            '..hhhhhh..',
            '.hhhhhhhh.',
            '.hssssssh.',
            '.hsewsewh.',
            '.ssssssss.',
            '..ssmmss..',
            '...SSSS...',
            '.aaaaaaaa.',
            'aaaaaaaaaa',
            'saaaaaaaas',
            's.aaaaaa.s',
            '..pppppp..',
            '..pp..pp..',
            '..pp..pp..',
            '.bbb..bbb.',
        ],
        palette: Object.assign({}, AVATAR.palette, { p: '#2e3a5c', b: '#14161c' }),
    };

    /** Turns a grid of characters into a crisp SVG (one <path> per colour). */
    const pixelSVG = (rows, palette = { '#': 'currentColor' }, cls = 'pixel-icon') => {
        const h = rows.length;
        const w = Math.max(...rows.map((r) => r.length));
        const paths = {};
        rows.forEach((row, y) => {
            let x = 0;
            while (x < row.length) {
                const c = row[x];
                if (!palette[c]) { x++; continue; }
                let run = 1;
                while (row[x + run] === c) run++;
                (paths[c] = paths[c] || []).push(`M${x} ${y}h${run}v1h-${run}z`);
                x += run;
            }
        });
        const body = Object.entries(paths)
            .map(([c, d]) => `<path style="fill:${palette[c]}" d="${d.join('')}"/>`)
            .join('');
        return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${body}</svg>`;
    };

    const icon = (name = '', label = '') => {
        const key = ICON_ALIASES[name.toLowerCase()] || name.toLowerCase();
        if (ICONS[key]) return pixelSVG(ICONS[key]);
        const letter = (label || name || '?').trim().charAt(0).toUpperCase() || '?';
        return `<span class="icon-letter" aria-hidden="true">${esc(letter)}</span>`;
    };

    const COVER_PALETTES = [
        { sky: ['#141a33', '#1d2247', '#2b2d5e'], far: '#3b3a7a', near: '#181838', sun: '#ffd447' },
        { sky: ['#0c2024', '#103234', '#16464a'], far: '#1f6b5c', near: '#0a201d', sun: '#4dff88' },
        { sky: ['#22102a', '#33163b', '#4a1f4f'], far: '#7a2f68', near: '#200d24', sun: '#ff6bb0' },
        { sky: ['#0d1830', '#122648', '#193866'], far: '#235a8a', near: '#0b1730', sun: '#5ad8ff' },
        { sky: ['#24140c', '#3a1f10', '#552d14'], far: '#8a4a1f', near: '#1f1109', sun: '#ffb347' },
        { sky: ['#131418', '#1b1d23', '#262931'], far: '#3d424f', near: '#111216', sun: '#eceef4' },
    ];

    /** A unique, deterministic pixel landscape for projects without an image. */
    const coverSVG = (seed, paletteIndex, { w: W = 32, h: H = 18, cls = 'project-cover-art', sun, stars = Math.round(W * 0.45), ground = false } = {}) => {
        const rand = seededRandom(hashString(seed));
        const pal = COVER_PALETTES[(paletteIndex ?? Math.floor(rand() * COVER_PALETTES.length)) % COVER_PALETTES.length];
        const sunColor = sun || pal.sun;
        const band = (f) => Math.round(H * f);
        const rect = (x, y, w, h, fill, op) =>
            `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${fill}"${op ? ` opacity="${op}"` : ''}/>`;

        let s = rect(0, 0, W, band(0.34), pal.sky[0]) + rect(0, band(0.34), W, band(0.28), pal.sky[1]) + rect(0, band(0.62), W, H - band(0.62), pal.sky[2]);
        for (let i = 0; i < stars; i++) {
            s += rect(Math.floor(rand() * W), Math.floor(rand() * H * 0.5), 1, 1, '#fff', (0.3 + rand() * 0.6).toFixed(2));
        }
        const sx = 3 + Math.floor(rand() * (W - 9));
        const sy = 2 + Math.floor(rand() * 3);
        s += rect(sx + 1, sy, 2, 1, sunColor) + rect(sx, sy + 1, 4, 2, sunColor) + rect(sx + 1, sy + 3, 2, 1, sunColor);

        const ridge = (min, max, color) => {
            let h = min + Math.floor(rand() * (max - min));
            let dir = rand() < 0.5 ? 1 : -1;
            let out = '';
            for (let x = 0; x < W; x++) {
                if (rand() < 0.3) dir = -dir;
                if (rand() < 0.75) h += dir;
                if (h >= max) { h = max; dir = -1; }
                if (h <= min) { h = min; dir = 1; }
                out += rect(x, H - h, 1, h, color);
            }
            return out;
        };
        s += ridge(band(0.22), band(0.55), pal.far) + ridge(Math.max(1, band(0.06)), band(0.28), pal.near);
        if (ground) {
            // grass line + dithered dirt for the sprite to stand on
            s += rect(0, H - 3, W, 3, '#1a1d27') + rect(0, H - 3, W, 1, sunColor);
            for (let x = 0; x < W; x += 2) s += rect(x + ((x / 2) % 2), H - 2 + ((x / 2) % 2), 1, 1, '#262a38');
        }
        return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${s}</svg>`;
    };

    /* ----------------------------------------------------------------------
       Engine
    ---------------------------------------------------------------------- */
    class PortfolioEngine {
        constructor(data) {
            this.data = data;
            this.konamiCode = [];
            this.konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

            this.applyMeta();
            this.applyTheme();
            this.renderHero();
            this.renderAbout();
            this.renderSkills();
            this.renderExperience();
            this.renderProjects();
            this.renderContact();
            this.renderFooter();
            this.finalizeSections();
            this.renderNav();

            this.setupNavigation();
            this.setupScrollEffects();
            this.setupReveal();
            this.setupForm();
            this.setupKeyboard();
            this.setupPlaceholderLinks();
            this.initStarfield();
            this.startTyping();
        }

        /* ---------- Meta & theme ---------- */
        applyMeta() {
            const { meta = {}, profile = {} } = this.data;
            if (hasText(meta.title)) document.title = meta.title;
            if (hasText(meta.description)) {
                $('meta[name="description"]')?.setAttribute('content', meta.description);
            }
            $$('[data-bind]').forEach((el) => {
                const value = profile[el.dataset.bind];
                if (hasText(value)) el.textContent = value;
            });
            if (!hasText(profile.handle)) $('.nav-logo-text').textContent = profile.name || 'PORTFOLIO';
        }

        applyTheme() {
            const accent = this.data.theme?.accent;
            if (!hasText(accent)) return;
            const ctx = document.createElement('canvas').getContext('2d');
            ctx.fillStyle = '#000';
            ctx.fillStyle = accent;
            const hex = ctx.fillStyle; // normalised to #rrggbb
            if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
            const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
            const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
            const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
            // Pick whichever ink gives the higher contrast on the accent colour
            const contrastDark = (L + 0.05) / (0.0056 + 0.05);
            const contrastLight = 1.05 / (L + 0.05);
            const root = document.documentElement.style;
            root.setProperty('--accent', hex);
            root.setProperty('--accent-ink', contrastDark >= contrastLight ? '#07110b' : '#ffffff');
        }

        /* ---------- Section scaffolding ---------- */
        sectionHead(id, index) {
            const conf = Object.assign({}, SECTION_DEFAULTS[id], this.data.sections?.[id]);
            const num = String(index).padStart(2, '0');
            return `
                <header class="section-head reveal">
                    <p class="section-kicker"><span class="section-num">${num}</span><span aria-hidden="true">//</span> ${esc(conf.file)}</p>
                    <h2 class="section-title" id="${id}-title">${esc(conf.title)}</h2>
                </header>`;
        }

        finalizeSections() {
            const sections = $$('[data-section]');
            this.sections = [];
            sections.forEach((section) => {
                if (section.dataset.empty === 'true') {
                    section.remove();
                    return;
                }
                this.sections.push(section);
            });
            this.sections.forEach((section, i) => {
                const id = section.id;
                section.setAttribute('aria-labelledby', `${id}-title`);
                $('.container', section).insertAdjacentHTML('afterbegin', this.sectionHead(id, i + 1));
            });
        }

        markEmpty(id) {
            const el = document.getElementById(id);
            if (el) el.dataset.empty = 'true';
        }

        /* ---------- Navigation ---------- */
        renderNav() {
            const links = this.sections.map((section) => {
                const id = section.id;
                const conf = Object.assign({}, SECTION_DEFAULTS[id], this.data.sections?.[id]);
                return `<li><a class="nav-link" href="#${id}" data-nav="${id}">${esc(conf.nav || conf.title)}</a></li>`;
            });
            $('#nav-links').innerHTML = links.join('');
            if (!this.sections.some((s) => s.id === 'contact')) $('.nav-cta')?.remove();
        }

        setupNavigation() {
            const header = $('#site-header');
            const toggle = $('#nav-toggle');
            const menu = $('#nav-menu');
            const mobileQuery = window.matchMedia('(max-width: 899px)');

            const setOpen = (open) => {
                header.classList.toggle('is-open', open);
                document.body.classList.toggle('nav-open', open);
                toggle.setAttribute('aria-expanded', String(open));
                toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
                if (open) $('a', menu)?.focus({ preventScroll: true });
            };

            toggle.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));
            menu.addEventListener('click', (e) => {
                if (e.target.closest('a')) setOpen(false);
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && header.classList.contains('is-open')) {
                    setOpen(false);
                    toggle.focus();
                }
            });
            document.addEventListener('click', (e) => {
                if (header.classList.contains('is-open') && !header.contains(e.target)) setOpen(false);
            });
            mobileQuery.addEventListener('change', (e) => {
                if (!e.matches) setOpen(false);
            });

            // Highlight the nav link of the section currently in view
            const navLinks = new Map($$('.nav-link').map((a) => [a.dataset.nav, a]));
            const setActive = (id) => {
                navLinks.forEach((a, key) => {
                    const active = key === id;
                    a.classList.toggle('is-active', active);
                    if (active) a.setAttribute('aria-current', 'location');
                    else a.removeAttribute('aria-current');
                });
            };
            if ('IntersectionObserver' in window) {
                const spy = new IntersectionObserver(
                    (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
                    { rootMargin: '-45% 0px -50% 0px' }
                );
                this.sections.forEach((s) => spy.observe(s));
                spy.observe($('#top'));
            }
        }

        setupScrollEffects() {
            const header = $('#site-header');
            const bar = $('#scroll-progress-bar');
            let ticking = false;
            const update = () => {
                const y = window.scrollY;
                const max = document.documentElement.scrollHeight - window.innerHeight;
                header.classList.toggle('is-scrolled', y > 8);
                bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
                ticking = false;
            };
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    ticking = true;
                    requestAnimationFrame(update);
                }
            }, { passive: true });
            update();
        }

        /* ---------- Hero ---------- */
        renderHero() {
            const { profile = {}, stats } = this.data;

            $('#hero-eyebrow').innerHTML = profile.available === false
                ? '<span class="eyebrow-label">Player 1 ready</span>'
                : `<span class="status-dot" aria-hidden="true"></span><span class="eyebrow-label">${esc(profile.availabilityText || 'Available for work')}</span>`;

            const roles = list(profile.roles);
            const role = $('#hero-role');
            if (roles.length) {
                role.innerHTML = `
                    <span class="sr-only">${esc(roles.join(', '))}</span>
                    <span class="hero-role-text" aria-hidden="true"><span class="hero-role-prompt">&gt;</span> <span id="typed">${esc(roles[0])}</span><span class="caret"></span></span>`;
            } else {
                role.remove();
            }

            const tagline = $('#hero-tagline');
            if (hasText(profile.tagline)) tagline.innerHTML = fmt(profile.tagline);
            else tagline.remove();

            const hasProjects = list(this.data.projects).length > 0;
            const actions = [];
            if (hasProjects) {
                const conf = Object.assign({}, SECTION_DEFAULTS.projects, this.data.sections?.projects);
                actions.push(`<a class="btn btn-primary btn-lg" href="#projects">View ${esc((conf.nav || conf.title).toLowerCase())} <span aria-hidden="true">▶</span></a>`);
            }
            actions.push(`<a class="btn btn-ghost btn-lg" href="#contact">Get in touch</a>`);
            if (hasText(profile.resume)) {
                actions.push(`<a class="btn btn-ghost btn-lg" ${linkAttrs(profile.resume)}>${pixelSVG(ICONS.resume)} Resume</a>`);
            }
            $('#hero-actions').innerHTML = actions.join('');

            this.renderHeroVisual();
            this.setupGlitch();

            const statsEl = $('#hero-stats');
            const items = list(stats);
            if (!items.length) {
                statsEl.remove();
                return;
            }
            statsEl.innerHTML = items.map((s) => {
                const numeric = typeof s.value === 'number';
                const value = numeric ? formatNumber(s.value) : esc(s.value);
                return `
                    <div class="stat">
                        <dt class="stat-label">${esc(s.label)}</dt>
                        <dd class="stat-value"${numeric ? ` data-count="${s.value}"` : ''} data-suffix="${esc(s.suffix || '')}">${value}${esc(s.suffix || '')}</dd>
                    </div>`;
            }).join('');
            this.observeOnce(statsEl, () => this.animateCounters(statsEl));
        }

        /** A little arcade cabinet screen: generated landscape, player sprite and HUD. */
        renderHeroVisual() {
            const el = $('#hero-visual');
            if (!el) return;
            const { profile = {}, stats } = this.data;
            if (this.data.settings?.heroVisual === false) {
                el.remove();
                $('.hero-grid')?.classList.add('is-single');
                return;
            }
            const numbers = list(stats).map((s) => s.value).filter((v) => typeof v === 'number');
            const hiScore = String(Math.min(Math.max(0, ...numbers, 0), 999999)).padStart(6, '0');
            const label = profile.handle || profile.name || 'PLAYER 1';
            el.innerHTML = `
                <div class="arcade">
                    <div class="arcade-screen">
                        ${coverSVG(`${profile.name || ''}-hero`, 0, { w: 48, h: 36, cls: 'arcade-scene', sun: 'var(--accent)', stars: 12, ground: true })}
                        <div class="arcade-sprite">${pixelSVG(SPRITE.rows, SPRITE.palette, 'arcade-sprite-art')}</div>
                        <div class="arcade-hud">
                            <span><b>1UP</b> 000${String(list(this.data.projects).length).padStart(3, '0')}</span>
                            <span><b>HI</b> ${hiScore}</span>
                        </div>
                        <p class="arcade-start">Press start</p>
                    </div>
                    <div class="arcade-base">
                        <span class="arcade-label">P1 · ${esc(label)}</span>
                        <span class="arcade-buttons"><i></i><i></i><i></i></span>
                    </div>
                </div>`;
        }

        /** Short RGB-split glitch on the name: once after load and on hover. */
        setupGlitch() {
            const name = $('#hero-name');
            if (!name) return;
            name.dataset.text = name.textContent.trim();
            if (reducedMotion.matches) return;
            const play = () => {
                if (name.classList.contains('is-glitching')) return;
                name.classList.add('is-glitching');
            };
            name.addEventListener('animationend', (e) => {
                if (e.pseudoElement === '::after' || e.animationName === 'glitch-b') name.classList.remove('is-glitching');
            });
            name.addEventListener('mouseenter', play);
            (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(play, 500));
        }

        animateCounters(container) {
            if (reducedMotion.matches) return;
            $$('[data-count]', container).forEach((counter, i) => {
                const target = Number(counter.dataset.count);
                const suffix = counter.dataset.suffix || '';
                const duration = 1400;
                const delay = i * 90;
                let start = null;
                counter.textContent = `0${suffix}`;
                const tick = (now) => {
                    if (start === null) start = now + delay;
                    const t = Math.min(Math.max((now - start) / duration, 0), 1);
                    const eased = 1 - Math.pow(1 - t, 3);
                    counter.textContent = formatNumber(target * eased) + suffix;
                    if (t < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
        }

        startTyping() {
            const roles = list(this.data.profile?.roles);
            const typed = $('#typed');
            if (!typed || roles.length < 2 || reducedMotion.matches) return;

            let roleIndex = 0;
            let charIndex = roles[0].length;
            let deleting = true;
            typed.textContent = roles[0];

            const step = () => {
                if (document.hidden) {
                    setTimeout(step, 500);
                    return;
                }
                const current = roles[roleIndex];
                if (deleting) {
                    charIndex--;
                    typed.textContent = current.slice(0, charIndex);
                    if (charIndex === 0) {
                        deleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                    }
                    setTimeout(step, 28);
                } else {
                    const next = roles[roleIndex];
                    charIndex++;
                    typed.textContent = next.slice(0, charIndex);
                    if (charIndex === next.length) {
                        deleting = true;
                        setTimeout(step, 2200);
                    } else {
                        setTimeout(step, 55);
                    }
                }
            };
            setTimeout(step, 2400);
        }

        /* ---------- About ---------- */
        renderAbout() {
            const { about = {}, profile = {} } = this.data;
            const paragraphs = list(about.paragraphs);
            const facts = list(about.facts);
            if (!paragraphs.length && !facts.length) return this.markEmpty('about');

            const text = $('#about-text');
            if (paragraphs.length) {
                text.innerHTML = paragraphs.map((p, i) => `<p class="reveal" style="--d:${i * 80}ms">${fmt(p)}</p>`).join('');
            } else {
                text.remove();
            }

            const avatar = hasText(profile.avatar)
                ? `<img src="${esc(safeUrl(profile.avatar))}" alt="${esc(profile.name || 'Avatar')}" width="320" height="320" loading="lazy" decoding="async">`
                : pixelSVG(AVATAR.rows, AVATAR.palette, 'pixel-avatar');

            const firstRole = list(profile.roles)[0];
            $('#player-card').innerHTML = `
                <div class="player-card-top">
                    <span class="player-card-tag">P1</span>
                    <div class="avatar-frame">${avatar}</div>
                </div>
                <div class="player-card-body">
                    ${hasText(profile.name) ? `<p class="player-name">${esc(profile.name)}</p>` : ''}
                    ${hasText(firstRole) ? `<p class="player-role">${esc(firstRole)}</p>` : ''}
                    ${facts.length ? `<dl class="facts">${facts.map((f) => `
                        <div class="fact"><dt>${esc(f.label)}</dt><dd>${fmt(f.value)}</dd></div>`).join('')}
                    </dl>` : ''}
                </div>`;
        }

        /* ---------- Skills ---------- */
        renderSkills() {
            const groups = list(this.data.skills).filter((g) => list(g.items).length);
            if (!groups.length) return this.markEmpty('skills');

            $('#skills-grid').innerHTML = groups.map((group, gi) => {
                const items = list(group.items);
                const leveled = items.filter((s) => typeof s.level === 'number');
                const tags = items.filter((s) => typeof s.level !== 'number');
                const meters = leveled.map((s) => {
                    const level = Math.max(0, Math.min(100, s.level));
                    const blocks = Math.round(level / 10);
                    const cells = Array.from({ length: 10 }, (_, i) =>
                        `<span class="${i < blocks ? 'on' : ''}" style="--i:${i}"></span>`).join('');
                    return `
                        <li class="skill">
                            <div class="skill-row">
                                <span class="skill-name">${esc(s.name)}</span>
                                <span class="skill-lv">LV ${blocks}</span>
                            </div>
                            <div class="skill-meter" role="img" aria-label="${esc(s.name)}: level ${blocks} of 10">${cells}</div>
                        </li>`;
                }).join('');
                return `
                    <article class="card skill-card reveal" style="--d:${gi * 80}ms">
                        <header class="skill-card-head">
                            <h3 class="card-title">${esc(group.category || 'Skills')}</h3>
                            <span class="count-badge" aria-label="${items.length} skills">${items.length}</span>
                        </header>
                        ${meters ? `<ul class="skill-list" role="list">${meters}</ul>` : ''}
                        ${tags.length ? `<ul class="tag-list" role="list">${tags.map((t) => `<li class="tag">${esc(t.name)}</li>`).join('')}</ul>` : ''}
                    </article>`;
            }).join('');
        }

        /* ---------- Experience ---------- */
        renderExperience() {
            const jobs = list(this.data.experience);
            if (!jobs.length) return this.markEmpty('experience');

            const limit = Math.max(1, SETTINGS.experienceVisible || jobs.length);
            $('#timeline').innerHTML = jobs.map((job, i) => {
                const current = !hasText(job.end);
                const company = hasText(job.url)
                    ? `<a ${linkAttrs(job.url)}>${esc(job.company)}</a>`
                    : esc(job.company || '');
                const highlights = list(job.highlights);
                const tech = list(job.tech);
                return `
                    <li class="tl-item reveal${current ? ' is-current' : ''}"${i >= limit ? ' hidden' : ''}>
                        <span class="tl-marker" aria-hidden="true"></span>
                        <article class="card tl-card">
                            <header class="tl-head">
                                <div>
                                    <h3 class="card-title tl-role">${esc(job.role)}</h3>
                                    <p class="tl-company">${company}${hasText(job.location) ? `<span class="tl-sep" aria-hidden="true">·</span><span class="tl-location">${esc(job.location)}</span>` : ''}</p>
                                </div>
                                <p class="tl-date">
                                    <span>${esc(job.start || '')}${job.start ? ' — ' : ''}${current ? 'Present' : esc(job.end)}</span>
                                    ${current ? '<span class="badge badge-live">Current</span>' : ''}
                                </p>
                            </header>
                            ${hasText(job.summary) ? `<p class="tl-summary">${fmt(job.summary)}</p>` : ''}
                            ${highlights.length ? `<ul class="tl-highlights">${highlights.map((h) => `<li>${fmt(h)}</li>`).join('')}</ul>` : ''}
                            ${tech.length ? `<ul class="tag-list" role="list" aria-label="Technologies">${tech.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>` : ''}
                        </article>
                    </li>`;
            }).join('');

            if (jobs.length > limit) {
                this.createToggle($('#experience-more'), {
                    more: `Show all ${jobs.length} quests`,
                    less: 'Show fewer',
                    onToggle: (expanded) => {
                        $$('.tl-item', $('#timeline')).forEach((item, i) => {
                            if (i >= limit) {
                                item.hidden = !expanded;
                                if (expanded) this.revealNow(item);
                            }
                        });
                        if (!expanded) $('#experience').scrollIntoView({ block: 'start' });
                    },
                });
            }
        }

        /* ---------- Projects ---------- */
        renderProjects() {
            const projects = list(this.data.projects)
                .map((p, i) => ({ ...p, _i: i }))
                .sort((a, b) => (b.featured === true) - (a.featured === true) || a._i - b._i);
            if (!projects.length) return this.markEmpty('projects');

            const grid = $('#projects-grid');
            grid.innerHTML = projects.map((p, index) => {
                const cover = hasText(p.image)
                    ? `<img src="${esc(safeUrl(p.image))}" alt="" loading="lazy" decoding="async">`
                    : coverSVG(p.title || String(p._i), index);
                const tags = list(p.tags);
                const links = list(p.links).filter((l) => hasText(l.url));
                return `
                    <article class="card project-card reveal" data-category="${esc(p.category || '')}">
                        <div class="project-cover">
                            ${cover}
                            ${p.featured ? '<span class="badge badge-featured">★ Featured</span>' : ''}
                        </div>
                        <div class="project-body">
                            ${p.category || p.year ? `<p class="project-meta">${p.category ? `<span>${esc(p.category)}</span>` : ''}${p.year ? `<span>${esc(p.year)}</span>` : ''}</p>` : ''}
                            <h3 class="card-title project-title">${esc(p.title)}</h3>
                            ${hasText(p.description) ? `<p class="project-desc">${fmt(p.description)}</p>` : ''}
                            ${tags.length ? `<ul class="tag-list" role="list" aria-label="Built with">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>` : ''}
                            ${links.length ? `<div class="project-links">${links.map((l) => `
                                <a class="link-arrow" ${linkAttrs(l.url)} aria-label="${esc(`${l.label || 'Open'} – ${p.title}`)}">${esc(l.label || 'Open')}<span aria-hidden="true">${isExternal(l.url) ? '↗' : '→'}</span></a>`).join('')}
                            </div>` : ''}
                        </div>
                    </article>`;
            }).join('');

            this.projectCards = $$('.project-card', grid);
            this.projectFilter = 'all';
            this.projectsExpanded = false;
            this.projectLimit = Math.max(1, SETTINGS.projectsVisible || projects.length);

            // Category filters (only when there is something to filter)
            const categories = [...new Set(projects.map((p) => p.category).filter(hasText))];
            const filters = $('#project-filters');
            if (categories.length > 1) {
                const count = (c) => projects.filter((p) => p.category === c).length;
                filters.innerHTML = [
                    `<button type="button" class="chip" data-filter="all" aria-pressed="true">All <span class="chip-count">${projects.length}</span></button>`,
                    ...categories.map((c) =>
                        `<button type="button" class="chip" data-filter="${esc(c)}" aria-pressed="false">${esc(c)} <span class="chip-count">${count(c)}</span></button>`),
                ].join('');
                filters.addEventListener('click', (e) => {
                    const chip = e.target.closest('.chip');
                    if (!chip) return;
                    this.projectFilter = chip.dataset.filter;
                    $$('.chip', filters).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
                    this.updateProjects();
                });
            } else {
                filters.remove();
            }

            this.projectsToggle = this.createToggle($('#projects-more'), {
                more: 'Show all projects',
                less: 'Show fewer',
                onToggle: (expanded) => {
                    this.projectsExpanded = expanded;
                    this.updateProjects();
                    if (!expanded) $('#projects').scrollIntoView({ block: 'start' });
                },
            });
            this.updateProjects();
        }

        updateProjects() {
            const matches = this.projectCards.filter(
                (card) => this.projectFilter === 'all' || card.dataset.category === this.projectFilter
            );
            const visible = this.projectsExpanded ? matches : matches.slice(0, this.projectLimit);
            this.projectCards.forEach((card) => {
                const show = visible.includes(card);
                const wasHidden = card.hidden;
                card.hidden = !show;
                if (show && wasHidden) this.revealNow(card);
            });
            const hiddenCount = matches.length - this.projectLimit;
            const wrap = $('#projects-more');
            wrap.hidden = hiddenCount <= 0;
            if (hiddenCount > 0) {
                this.projectsToggle.setLabel(this.projectsExpanded ? 'Show fewer' : `Show ${hiddenCount} more`);
            }
        }

        createToggle(container, { more, less, onToggle }) {
            container.innerHTML = `<button type="button" class="btn btn-ghost" aria-expanded="false"><span class="btn-label">${esc(more)}</span><span class="toggle-arrow" aria-hidden="true">▼</span></button>`;
            const button = $('button', container);
            const label = $('.btn-label', button);
            let expanded = false;
            button.addEventListener('click', () => {
                expanded = !expanded;
                button.setAttribute('aria-expanded', String(expanded));
                label.textContent = expanded ? less : more;
                onToggle(expanded);
            });
            return { setLabel: (text) => { label.textContent = text; } };
        }

        /* ---------- Contact ---------- */
        renderContact() {
            const { contact = {}, profile = {} } = this.data;
            if (contact.enabled === false) return this.markEmpty('contact');

            const heading = $('#contact-heading');
            if (hasText(contact.heading)) heading.textContent = contact.heading;
            else heading.remove();
            const text = $('#contact-text');
            if (hasText(contact.text)) text.innerHTML = fmt(contact.text);
            else text.remove();

            const items = [];
            if (hasText(profile.email)) {
                items.push(`
                    <li class="contact-item">
                        <span class="contact-icon">${icon('email')}</span>
                        <span class="contact-item-body">
                            <span class="contact-label">Email</span>
                            <a class="contact-value" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
                        </span>
                        <button type="button" class="copy-btn" data-copy="${esc(profile.email)}" aria-label="Copy email address">Copy</button>
                    </li>`);
            }
            if (hasText(profile.location)) {
                items.push(`
                    <li class="contact-item">
                        <span class="contact-icon">${icon('website')}</span>
                        <span class="contact-item-body">
                            <span class="contact-label">Location</span>
                            <span class="contact-value">${esc(profile.location)}</span>
                        </span>
                    </li>`);
            }
            const contactList = $('#contact-list');
            if (items.length) contactList.innerHTML = items.join('');
            else contactList.remove();

            const types = list(contact.projectTypes);
            const select = $('#cf-type');
            if (types.length) {
                select.innerHTML = types.map((t) => `<option>${esc(t)}</option>`).join('');
            } else {
                select.closest('.form-group').remove();
            }

            contactList.addEventListener?.('click', async (e) => {
                const btn = e.target.closest('.copy-btn');
                if (!btn) return;
                try {
                    await navigator.clipboard.writeText(btn.dataset.copy);
                    btn.textContent = 'Copied!';
                    btn.classList.add('is-done');
                    this.toast('Email copied to clipboard');
                    setTimeout(() => {
                        btn.textContent = 'Copy';
                        btn.classList.remove('is-done');
                    }, 2000);
                } catch {
                    window.location.href = `mailto:${btn.dataset.copy}`;
                }
            });
        }

        setupForm() {
            const form = $('#contact-form');
            if (!form) return;
            const status = $('#form-status');
            const submit = $('#cf-submit');
            const fields = $$('input[required], textarea[required]', form);

            const messageFor = (input) => {
                const v = input.validity;
                if (v.valueMissing) return 'This field is required.';
                if (v.typeMismatch) return 'Please enter a valid email address.';
                if (v.tooShort) return `Please write at least ${input.minLength} characters.`;
                return '';
            };
            const validate = (input) => {
                const msg = messageFor(input);
                const error = document.getElementById(`${input.id}-error`);
                input.classList.toggle('is-invalid', !!msg);
                input.setAttribute('aria-invalid', String(!!msg));
                if (error) {
                    error.textContent = msg;
                    input.setAttribute('aria-describedby', error.id);
                }
                return !msg;
            };

            fields.forEach((input) => {
                input.addEventListener('blur', () => input.value && validate(input));
                input.addEventListener('input', () => input.classList.contains('is-invalid') && validate(input));
            });

            const setStatus = (msg, type = '') => {
                status.innerHTML = msg;
                status.className = `form-status${type ? ` is-${type}` : ''}`;
            };

            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const invalid = fields.filter((f) => !validate(f));
                if (invalid.length) {
                    invalid[0].focus();
                    setStatus('Please fix the highlighted fields.', 'error');
                    return;
                }
                const payload = Object.fromEntries(new FormData(form));
                if (payload._gotcha) return; // bot
                delete payload._gotcha;

                const endpoint = this.data.contact?.formEndpoint;
                const email = this.data.profile?.email;

                if (!hasText(endpoint)) {
                    // No backend configured: hand off to the visitor's email app
                    const subject = `${payload.type ? `[${payload.type}] ` : ''}Message from ${payload.name}`;
                    const body = `${payload.message}\n\n— ${payload.name} (${payload.email})`;
                    window.location.href = `mailto:${email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                    setStatus('Opening your email app… If nothing happens, email me directly.', 'success');
                    return;
                }

                submit.disabled = true;
                submit.classList.add('is-loading');
                $('.btn-label', submit).textContent = 'Sending…';
                setStatus('');
                try {
                    const res = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                        body: JSON.stringify(payload),
                    });
                    if (!res.ok) throw new Error(String(res.status));
                    form.reset();
                    fields.forEach((f) => f.classList.remove('is-invalid'));
                    setStatus('Message sent! I\'ll get back to you soon.', 'success');
                    this.toast('Message sent — thanks for reaching out!');
                } catch {
                    setStatus(`Something went wrong. Please try again${email ? ` or email <a href="mailto:${esc(email)}">${esc(email)}</a>` : ''}.`, 'error');
                } finally {
                    submit.disabled = false;
                    submit.classList.remove('is-loading');
                    $('.btn-label', submit).textContent = 'Send message';
                }
            });
        }

        /* ---------- Footer ---------- */
        renderFooter() {
            const { socials, profile = {}, footer = {} } = this.data;
            const links = list(socials).filter((s) => hasText(s.url));
            const ul = $('#footer-socials');
            if (links.length) {
                ul.innerHTML = links.map((s) => `
                    <li><a class="social-link" ${linkAttrs(s.url)} aria-label="${esc(s.label || s.icon)}" title="${esc(s.label || s.icon)}">${icon(s.icon || '', s.label)}</a></li>`).join('');
            } else {
                ul.remove();
            }
            $('#footer-copy').textContent = `© ${new Date().getFullYear()} ${profile.name || ''}`.trim();
            const note = $('#footer-note');
            if (hasText(footer.note)) note.innerHTML = fmt(footer.note);
            else note.remove();
        }

        /* ---------- Scroll reveal ---------- */
        observeOnce(el, callback, options = { threshold: 0.3 }) {
            if (!('IntersectionObserver' in window)) return callback();
            const io = new IntersectionObserver((entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    io.disconnect();
                    callback();
                }
            }, options);
            io.observe(el);
        }

        setupReveal() {
            const targets = $$('.reveal');
            if (!('IntersectionObserver' in window) || reducedMotion.matches) {
                targets.forEach((el) => el.classList.add('is-visible'));
                return;
            }
            this.revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        this.revealObserver.unobserve(entry.target);
                        this.finishReveal(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
            targets.forEach((el) => this.revealObserver.observe(el));
        }

        /** Plays the reveal, then drops the helper classes so normal hover transitions apply. */
        finishReveal(el) {
            el.classList.add('is-visible');
            const delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
            clearTimeout(el._revealTimer);
            el._revealTimer = setTimeout(() => el.classList.remove('reveal', 'is-visible'), delay + 1100);
        }

        revealNow(el) {
            if (reducedMotion.matches) return;
            el.classList.remove('is-visible');
            el.classList.add('reveal');
            void el.offsetWidth; // restart transition
            requestAnimationFrame(() => this.finishReveal(el));
        }

        /* ---------- Small UX helpers ---------- */
        setupPlaceholderLinks() {
            // Template links still pointing to "#" show a friendly hint instead of jumping to the top
            document.addEventListener('click', (e) => {
                const a = e.target.closest('a[href="#"]');
                if (!a) return;
                e.preventDefault();
                this.toast('Placeholder link — add your own URL in data.js');
            });
        }

        toast(message, duration = 3200) {
            const region = $('#toast-region');
            const el = document.createElement('div');
            el.className = 'toast';
            el.textContent = message;
            region.appendChild(el);
            requestAnimationFrame(() => el.classList.add('is-shown'));
            setTimeout(() => {
                el.classList.remove('is-shown');
                setTimeout(() => el.remove(), 300);
            }, duration);
        }

        setupKeyboard() {
            if (!SETTINGS.easterEgg) return;
            document.addEventListener('keydown', (e) => {
                if (e.target.closest('input, textarea, select')) return;
                this.konamiCode.push(e.code);
                if (this.konamiCode.length > this.konamiSequence.length) this.konamiCode.shift();
                if (this.konamiCode.join() === this.konamiSequence.join()) {
                    this.konamiCode = [];
                    this.activateEasterEgg();
                }
            });
        }

        activateEasterEgg() {
            if (document.body.classList.contains('rainbow')) return;
            document.body.classList.add('rainbow');
            this.toast('★ Rainbow mode unlocked! Konami code accepted.', 4000);
            setTimeout(() => document.body.classList.remove('rainbow'), 6000);
        }

        /* ---------- Hero starfield (canvas, pauses when off-screen) ---------- */
        initStarfield() {
            const canvas = $('#hero-stars');
            if (!canvas) return;
            if (!SETTINGS.starfield || !canvas.getContext) {
                canvas.remove();
                return;
            }
            const ctx = canvas.getContext('2d');
            const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#4dff88';
            let stars = [];
            let width = 0;
            let height = 0;
            let visible = true;
            let frame = null;

            const resize = () => {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                width = canvas.clientWidth;
                height = canvas.clientHeight;
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                const count = Math.min(140, Math.round((width * height) / 9000));
                stars = Array.from({ length: count }, () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    z: Math.random() * 0.8 + 0.2,
                    phase: Math.random() * Math.PI * 2,
                    tint: Math.random() < 0.12,
                }));
                draw(0, true);
            };

            const draw = (time, still = false) => {
                ctx.clearRect(0, 0, width, height);
                for (const s of stars) {
                    if (!still) {
                        s.y += s.z * 0.25;
                        if (s.y > height) {
                            s.y = -4;
                            s.x = Math.random() * width;
                        }
                    }
                    const twinkle = still ? 1 : 0.7 + 0.3 * Math.sin(time * 0.002 + s.phase);
                    ctx.globalAlpha = (0.25 + s.z * 0.55) * twinkle;
                    ctx.fillStyle = s.tint ? accent : '#dfe6ff';
                    const size = s.z > 0.8 ? 3 : 2;
                    ctx.fillRect(Math.round(s.x), Math.round(s.y), size, size);
                }
                ctx.globalAlpha = 1;
            };

            const loop = (time) => {
                draw(time);
                frame = requestAnimationFrame(loop);
            };
            const sync = () => {
                const shouldRun = visible && !document.hidden && !reducedMotion.matches;
                if (shouldRun && !frame) frame = requestAnimationFrame(loop);
                if (!shouldRun && frame) {
                    cancelAnimationFrame(frame);
                    frame = null;
                }
            };

            if ('ResizeObserver' in window) {
                let pending = null;
                new ResizeObserver(() => {
                    cancelAnimationFrame(pending);
                    pending = requestAnimationFrame(resize);
                }).observe(canvas);
            }
            resize();
            if ('IntersectionObserver' in window) {
                new IntersectionObserver(([entry]) => {
                    visible = entry.isIntersecting;
                    sync();
                }).observe(canvas);
            }
            document.addEventListener('visibilitychange', sync);
            reducedMotion.addEventListener?.('change', () => {
                sync();
                if (reducedMotion.matches) draw(0, true);
            });
            sync();
        }
    }

    const boot = () => {
        try {
            window.portfolio = new PortfolioEngine(DATA);
        } catch (err) {
            console.error('[portfolio] Something in data.js could not be rendered:', err);
        }
        console.log('%c🎮 8-Bit Portfolio ready. Try the Konami code: ↑↑↓↓←→←→BA', 'color:#4dff88');
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
