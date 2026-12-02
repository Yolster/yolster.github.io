/* ==========================================================================
   YOLSTER.OS — Pure Vanilla JavaScript Spatial Desktop Engine
   ========================================================================== */

(() => {
    "use strict";

    // Inline fallback snapshot used ONLY if fetching ./data/portfolio.json fails (e.g. file://)
    const FALLBACK_PORTFOLIO_DATA = {
        profile: {
            name: "Arda",
            handle: "yolster",
            role: "Computer Engineering Student",
            location: "Turkiye",
            status: "Offline · OMU",
            bio: "Hello. I'm Arda — a passionate Computer Engineering student based in Turkiye, currently expanding my knowledge and exploring modern web technologies.",
            subBio: "Always eager to learn, build, and solve real-world problems through code.",
            avatar: "https://plus.unsplash.com/premium_vector-1730375340249-3c7607219d3e?fm=jpg&q=60&w=3000",
            banner: "https://images.unsplash.com/photo-1523134429497-f6a80bf01e9a?fm=jpg&q=60&w=3000&auto=format&fit=crop",
            githubUsername: "yolster"
        },
        cv: {
            path: "resume.pdf",
            downloadName: "Arda_Aktan_CV.pdf"
        },
        contact: {
            formAction: "https://formspree.io/f/xpqggqwz"
        },
        links: [
            { id: "github", label: "GitHub", handle: "@yolster", url: "https://github.com/yolster" },
            { id: "linkedin", label: "LinkedIn", handle: "arda-aktan", url: "https://www.linkedin.com/in/arda-aktan-079930340/" },
            { id: "website", label: "Website", handle: "yolster.me", url: "https://yolster.me" },
            { id: "repo", label: "OS Source", handle: "yolster.github.io", url: "https://github.com/yolster/yolster.github.io" }
        ],
        education: [
            {
                degree: "B.S. Computer Engineering",
                school: "Ondokuz Mayıs University",
                period: "2025 - Present",
                description: "Actively learning core computer science concepts, algorithms, and software development."
            }
        ],
        projects: [
            {
                id: "webterminal",
                name: "webterminal",
                url: "https://yolster.me/webterminal",
                image: "",
                description: "A web-based terminal interface clone.",
                tags: ["JavaScript", "HTML5", "CSS3", "CLI"]
            },
            {
                id: "sysinfo",
                name: "sysinfo",
                url: "https://github.com/yolster/sysinfo",
                image: "",
                description: "System information retrieval and monitoring tool.",
                tags: ["System", "CLI", "Monitoring"]
            },
            {
                id: "dailytodo",
                name: "dailytodo",
                url: "https://github.com/yolster/dailytodo",
                image: "",
                description: "A daily task management application to keep track of daily chores.",
                tags: ["Productivity", "Web App"]
            }
        ],
        certifications: [
            {
                title: "Vodafone Yaz Kampüsü",
                issuer: "Vodafone",
                date: "Haz 2026 tarihinde verildi",
                credentialId: "5cb7b589-0b2e-418f",
                url: "https://anbeankampus.co/sertifika/5cb7b589-0b2e-418f",
                skills: []
            },
            {
                title: "Full Speed Python",
                issuer: "Educative",
                date: "May 2026 tarihinde verildi",
                credentialId: "Q0AM3VG1I1",
                url: "https://www.educative.io/verify-certificate/Q0AM3VG1I1",
                skills: ["Python"]
            },
            {
                title: "Javascript",
                issuer: "HackerRank",
                date: "May 2026 tarihinde verildi · Oca 2036 tarihinde süresi bitiyor",
                credentialId: "c7a88304bec1",
                url: "https://www.hackerrank.com/certificates/c7a88304bec1",
                skills: ["JavaScript"]
            },
            {
                title: "SQL",
                issuer: "HackerRank",
                date: "May 2026 tarihinde verildi · Oca 2036 tarihinde süresi bitiyor",
                credentialId: "3ab02b72b406",
                url: "https://www.hackerrank.com/certificates/3ab02b72b406",
                skills: ["SQL"]
            }
        ],
        techStack: [
            { name: "JavaScript", icon: "devicon-javascript-plain colored", category: "Languages" },
            { name: "TypeScript", icon: "devicon-typescript-plain colored", category: "Languages" },
            { name: "Node.js", icon: "devicon-nodejs-plain colored", category: "Backend & Infra" },
            { name: "Python", icon: "devicon-python-plain colored", category: "Languages" },
            { name: "Ruby", icon: "devicon-ruby-plain colored", category: "Languages" },
            { name: "C", icon: "devicon-c-plain colored", category: "Languages" },
            { name: "Golang", icon: "devicon-go-original-wordmark colored", category: "Languages" },
            { name: "Docker", icon: "devicon-docker-plain colored", category: "Backend & Infra" },
            { name: "Tailwind", icon: "devicon-tailwindcss-original colored", category: "Frontend" },
            { name: "MySQL", icon: "devicon-mysql-plain colored", category: "Databases" },
            { name: "PostgreSQL", icon: "devicon-postgresql-plain colored", category: "Databases" },
            { name: "Git", icon: "devicon-git-plain colored", category: "Tools" },
            { name: "Bash", icon: "devicon-bash-plain", category: "Tools" },
            { name: "HTML5", icon: "devicon-html5-plain colored", category: "Frontend" },
            { name: "CSS3", icon: "devicon-css3-plain colored", category: "Frontend" }
        ]
    };

    const APP_ICONS = {
        about: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>`,
        projects: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/></svg>`,
        stack: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 4.5-9 4.5L3 6.5 12 2Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 17.5 9 4.5 9-4.5"/></svg>`,
        certs: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5"/></svg>`,
        terminal: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        cv: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
        contact: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v12H5.17L4 17.17V4z"/><path d="M8 9h8"/><path d="M8 13h5"/></svg>`
    };

    const APP_REGISTRY = {
        about: { id: "about", title: "About Me", crumb: "~/about.app", shortLabel: "About", width: 650, height: 540 },
        projects: { id: "projects", title: "Projects", crumb: "~/projects", shortLabel: "Projects", width: 680, height: 520 },
        stack: { id: "stack", title: "Tech Stack", crumb: "~/stack.matrix", shortLabel: "Tech Stack", width: 640, height: 490 },
        certs: { id: "certs", title: "Certificates", crumb: "~/certs.db", shortLabel: "Certificates", width: 580, height: 510 },
        terminal: { id: "terminal", title: "YolsterSH", crumb: "~/yolstersh", shortLabel: "Terminal", width: 560, height: 470 },
        cv: { id: "cv", title: "Resume / CV", crumb: "~/resume.pdf", shortLabel: "Resume.pdf", width: 640, height: 540 },
        contact: { id: "contact", title: "Contact", crumb: "~/comms.sh", shortLabel: "Contact", width: 610, height: 440 }
    };

    const THEMES = ["noir", "atelier", "sage"];
    const THEME_ALIASES = {
        obsidian: "noir",
        blueprint: "atelier",
        phosphor: "sage"
    };

    function normalizeTheme(name) {
        const key = String(name || "").toLowerCase().trim();
        const mapped = THEME_ALIASES[key] || key;
        return THEMES.includes(mapped) ? mapped : null;
    }

    const state = {
        data: null,
        usingFallback: false,
        dataLoadStatus: "json",
        dataLoadError: "",
        theme: normalizeTheme(document.documentElement.getAttribute("data-theme")) || "noir",
        bootTimestamp: Date.now(),
        terminalHistory: [],
        terminalHistoryIndex: -1,
        terminalOutputLines: []
    };

    // =========================================================================
    // Utilities
    // =========================================================================
    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function showToast(message) {
        const container = document.getElementById("toast-container");
        if (!container) return;
        const el = document.createElement("div");
        el.className = "toast";
        el.textContent = message;
        container.appendChild(el);
        setTimeout(() => {
            el.style.opacity = "0";
            el.style.transform = "translateX(12px)";
            el.style.transition = "all 0.2s ease";
            setTimeout(() => el.remove(), 200);
        }, 2300);
    }

    async function copyToClipboard(text, label = "Copied to clipboard") {
        try {
            await navigator.clipboard.writeText(text);
            showToast(label);
        } catch {
            showToast("Copy unavailable in this context");
        }
    }

    function isMobileShell() {
        return window.innerWidth <= 860;
    }

    // =========================================================================
    // 1. Data Loader & Normalizer
    // =========================================================================
    function isOfflineStatus(statusText) {
        return /offline|çevrimdışı|away/i.test(String(statusText || ""));
    }

    function getLinkById(data, id) {
        const list = Array.isArray(data?.links) ? data.links : [];
        return list.find((item) => item.id === id) || null;
    }

    function normalizePortfolioData(raw) {
        const fb = FALLBACK_PORTFOLIO_DATA;
        const src = raw && typeof raw === "object" ? raw : {};

        const profileSrc = src.profile && typeof src.profile === "object" ? src.profile : {};
        const ghUser = profileSrc.githubUsername || fb.profile.githubUsername;
        const profile = {
            ...fb.profile,
            ...profileSrc,
            githubUsername: ghUser,
            githubChartUrl: profileSrc.githubChartUrl || `https://ghchart.rshah.org/${encodeURIComponent(ghUser)}`
        };

        const meta = {
            osName: "YOLSTER.OS",
            version: "2.6",
            title: `${profile.name} — YOLSTER.OS Portfolio`,
            ...(src.meta && typeof src.meta === "object" ? src.meta : {})
        };

        let linksList = [];
        if (Array.isArray(src.links)) {
            linksList = src.links;
        } else if (src.links && Array.isArray(src.links.socials)) {
            linksList = src.links.socials;
        } else {
            linksList = fb.links;
        }
        linksList = linksList
            .filter((l) => l && l.url)
            .map((l) => ({
                id: l.id || String(l.label || "link").toLowerCase().replace(/\s+/g, "-"),
                label: l.label || l.id || "Link",
                handle: l.handle || l.url.replace(/^https?:\/\//, ""),
                url: l.url
            }));

        const cvSrc = src.cv && typeof src.cv === "object" ? src.cv : {};
        const cv = {
            path: cvSrc.path || fb.cv.path,
            downloadName: cvSrc.downloadName || fb.cv.downloadName
        };

        const contactFormAction =
            src.contact?.formAction ||
            (!Array.isArray(src.links) ? src.links?.contactFormAction : "") ||
            fb.contact.formAction;

        const education = Array.isArray(src.education) ? src.education : fb.education;

        const projects = (Array.isArray(src.projects) ? src.projects : fb.projects).map((p, idx) => ({
            id: p.id || `project-${idx + 1}`,
            name: p.name || "Untitled",
            url: p.url || "#",
            image: typeof p.image === "string" ? p.image.trim() : "",
            description: p.description || "",
            tags: Array.isArray(p.tags) ? p.tags : []
        }));

        const certifications = (Array.isArray(src.certifications) ? src.certifications : fb.certifications).map((c) => ({
            title: c.title || "Certification",
            issuer: c.issuer || "",
            date: c.date || "",
            credentialId: c.credentialId || "",
            url: c.url || "#",
            skills: Array.isArray(c.skills) ? c.skills : []
        }));

        const techStack = (Array.isArray(src.techStack) ? src.techStack : fb.techStack).map((t) => ({
            name: t.name || "",
            icon: t.icon || "",
            category: t.category || "Other"
        }));

        return {
            meta,
            profile,
            cv,
            contact: { formAction: contactFormAction },
            links: linksList,
            education,
            projects,
            certifications,
            techStack
        };
    }

    function applyPortfolioDataToChrome() {
        const d = state.data;
        if (!d) return;

        if (d.meta?.title) {
            document.title = d.meta.title;
        }

        const { profile, techStack, projects, certifications } = d;
        const hudName = document.getElementById("hud-name");
        const hudRole = document.getElementById("hud-role");
        const hudStatus = document.getElementById("hud-status");
        const hudStack = document.getElementById("hud-stack-count");
        const hudProj = document.getElementById("hud-proj-count");
        const hudCert = document.getElementById("hud-cert-count");
        const hudLed = document.querySelector("#ambient-hud .status-led");

        if (hudName) hudName.textContent = profile.name;
        if (hudRole) hudRole.textContent = profile.role;
        if (hudStatus) hudStatus.textContent = profile.status || "Online · OMU";
        if (hudLed) hudLed.classList.toggle("is-offline", isOfflineStatus(profile.status));
        if (hudStack) hudStack.textContent = String(techStack.length);
        if (hudProj) hudProj.textContent = String(projects.length);
        if (hudCert) hudCert.textContent = String(certifications.length);
    }

    function rerenderOpenWindows() {
        for (const [appId, win] of wm.windows.entries()) {
            if (appId !== "terminal") {
                renderAppBody(appId, win.bodyEl);
            }
        }
    }

    async function loadPortfolioData() {
        try {
            const response = await fetch("./data/portfolio.json", { cache: "no-store" });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const raw = await response.json();
            state.data = normalizePortfolioData(raw);
            state.usingFallback = false;
            state.dataLoadStatus = "json";
            state.dataLoadError = "";
        } catch (err) {
            state.data = normalizePortfolioData(FALLBACK_PORTFOLIO_DATA);
            state.usingFallback = true;
            state.dataLoadError = err?.message || "Fetch error";
            if (window.location.protocol === "file:") {
                state.dataLoadStatus = "file-fallback";
            } else {
                state.dataLoadStatus = "error";
                showToast(`portfolio.json okunamadı (${state.dataLoadError})`);
            }
        }

        applyPortfolioDataToChrome();
    }

    // =========================================================================
    // 2. Art-Directed Studio Ambient Canvas Wallpaper
    // =========================================================================
    class DesktopCanvas {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext("2d");
            this.mouse = { x: 0.55, y: 0.35 };
            this.smoothMouse = { x: 0.55, y: 0.35 };
            this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            this.resize();
            window.addEventListener("resize", () => this.resize());
            window.addEventListener("pointermove", (e) => {
                if (this.w > 0 && this.h > 0) {
                    this.mouse.x = e.clientX / this.w;
                    this.mouse.y = e.clientY / this.h;
                }
            });

            if (this.reducedMotion) {
                this.drawFrame(0);
            } else {
                const loop = (t) => {
                    this.drawFrame(t);
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);
            }
        }

        resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            this.w = window.innerWidth;
            this.h = window.innerHeight;
            this.canvas.width = Math.floor(this.w * dpr);
            this.canvas.height = Math.floor(this.h * dpr);
            this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (this.reducedMotion) this.drawFrame(0);
        }

        drawFrame(time) {
            const ctx = this.ctx;
            const theme = state.theme;
            ctx.clearRect(0, 0, this.w, this.h);

            // Smooth gentle cursor easing
            if (!this.reducedMotion) {
                this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * 0.04;
                this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * 0.04;
            }

            const breath = this.reducedMotion ? 0 : Math.sin(time * 0.00045) * 0.03;
            const cx = this.w * (0.28 + this.smoothMouse.x * 0.36);
            const cy = this.h * (0.22 + this.smoothMouse.y * 0.32);

            const palettes = {
                noir: {
                    glowA: "rgba(232, 106, 51, 0.11)",
                    glowB: "rgba(223, 201, 155, 0.06)",
                    grid: "rgba(255, 248, 236, 0.032)",
                    contour: "rgba(255, 248, 236, 0.045)",
                    tick: "rgba(255, 248, 236, 0.14)"
                },
                atelier: {
                    glowA: "rgba(214, 73, 30, 0.08)",
                    glowB: "rgba(166, 124, 55, 0.09)",
                    grid: "rgba(24, 22, 19, 0.045)",
                    contour: "rgba(24, 22, 19, 0.055)",
                    tick: "rgba(24, 22, 19, 0.16)"
                },
                sage: {
                    glowA: "rgba(107, 192, 154, 0.09)",
                    glowB: "rgba(212, 163, 89, 0.07)",
                    grid: "rgba(234, 236, 232, 0.032)",
                    contour: "rgba(234, 236, 232, 0.048)",
                    tick: "rgba(234, 236, 232, 0.14)"
                }
            };
            const p = palettes[theme] || palettes.noir;

            // Primary studio ambient light wash
            const r1 = Math.max(this.w, this.h) * (0.58 + breath);
            const grad1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, r1);
            grad1.addColorStop(0, p.glowA);
            grad1.addColorStop(0.55, p.glowB);
            grad1.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = grad1;
            ctx.fillRect(0, 0, this.w, this.h);

            // Secondary warm counterweight glow
            const gx2 = this.w * 0.82;
            const gy2 = this.h * 0.78;
            const r2 = Math.max(this.w, this.h) * 0.45;
            const grad2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, r2);
            grad2.addColorStop(0, p.glowB);
            grad2.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = grad2;
            ctx.fillRect(0, 0, this.w, this.h);

            // Crisp architectural hairline grid
            const step = 64;
            ctx.strokeStyle = p.grid;
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let x = step; x < this.w; x += step) {
                ctx.moveTo(x + 0.5, 0);
                ctx.lineTo(x + 0.5, this.h);
            }
            for (let y = step; y < this.h; y += step) {
                ctx.moveTo(0, y + 0.5);
                ctx.lineTo(this.w, y + 0.5);
            }
            ctx.stroke();

            // Delicate topographic contour arcs
            ctx.strokeStyle = p.contour;
            ctx.lineWidth = 1;
            const arcOriginX = this.w * 0.78;
            const arcOriginY = this.h * 0.24;
            for (let i = 1; i <= 5; i++) {
                ctx.beginPath();
                ctx.arc(arcOriginX, arcOriginY, i * 130 + breath * 140, Math.PI * 0.45, Math.PI * 1.25);
                ctx.stroke();
            }

            // Corner technical registration ticks (+)
            ctx.strokeStyle = p.tick;
            const marks = [
                [24, 56],
                [this.w - 24, 56],
                [24, this.h - 24],
                [this.w - 24, this.h - 24]
            ];
            ctx.beginPath();
            for (const [mx, my] of marks) {
                ctx.moveTo(mx - 5, my + 0.5);
                ctx.lineTo(mx + 5, my + 0.5);
                ctx.moveTo(mx + 0.5, my - 5);
                ctx.lineTo(mx + 0.5, my + 5);
            }
            ctx.stroke();
        }
    }

    // =========================================================================
    // 3. Window Manager
    // =========================================================================
    class WindowManager {
        constructor() {
            this.layer = document.getElementById("window-layer");
            this.snapPreview = document.getElementById("snap-preview");
            this.windows = new Map();
            this.topZ = 100;
            this.focusedId = null;
        }

        getStageRect() {
            const topBarH = 36;
            const dockH = 74;
            return {
                w: window.innerWidth,
                h: window.innerHeight - topBarH - dockH,
                topBarH
            };
        }

        openApp(appId, opts = {}) {
            const spec = APP_REGISTRY[appId];
            if (!spec) return null;

            if (this.windows.has(appId)) {
                const win = this.windows.get(appId);
                win.minimized = false;
                win.el.classList.remove("minimized");
                if (isMobileShell()) this.minimizeOthers(appId);
                this.focusWindow(appId);
                if (appId === "terminal") {
                    const input = win.el.querySelector(".term-input");
                    if (input) input.focus();
                }
                return win;
            }

            if (isMobileShell()) {
                this.minimizeOthers(appId);
            }

            const stage = this.getStageRect();
            const w = Math.min(opts.width || spec.width, stage.w - 32);
            const h = Math.min(opts.height || spec.height, stage.h - 24);
            const offset = this.windows.size * 26;
            const left = opts.x ?? Math.max(114, Math.min(stage.w - w - 20, Math.round((stage.w - w) / 2) + offset));
            const top = opts.y ?? Math.max(14, Math.min(stage.h - h - 14, 22 + offset));

            const el = document.createElement("section");
            el.className = "os-window";
            el.dataset.appId = appId;
            el.style.left = `${left}px`;
            el.style.top = `${top}px`;
            el.style.width = `${w}px`;
            el.style.height = `${h}px`;

            el.innerHTML = `
                <header class="win-titlebar">
                    <div class="win-controls">
                        <button type="button" class="win-ctrl-btn close" title="Close" aria-label="Close window">✕</button>
                        <button type="button" class="win-ctrl-btn minimize" title="Minimize" aria-label="Minimize window">—</button>
                        <button type="button" class="win-ctrl-btn maximize" title="Maximize / Restore" aria-label="Maximize window">▢</button>
                    </div>
                    <div class="win-title-center">
                        <span class="win-app-badge">${APP_ICONS[appId]}</span>
                        <span class="win-title-text">${escapeHtml(spec.title)}</span>
                    </div>
                    <span class="win-path-crumb">${escapeHtml(spec.crumb)}</span>
                </header>
                <div class="win-body ${appId === "terminal" ? "win-body-terminal" : ""}"></div>
                <div class="resize-handle e"></div>
                <div class="resize-handle s"></div>
                <div class="resize-handle se"></div>
            `;

            const bodyEl = el.querySelector(".win-body");
            renderAppBody(appId, bodyEl);

            const winObj = {
                id: appId,
                el,
                bodyEl,
                minimized: false,
                maximized: false,
                restoreRect: null
            };

            this.windows.set(appId, winObj);
            this.layer.appendChild(el);
            this.bindWindowEvents(winObj);
            this.focusWindow(appId);
            this.syncDockState();
            return winObj;
        }

        minimizeOthers(keepId) {
            for (const [id, win] of this.windows.entries()) {
                if (id !== keepId && !win.minimized) {
                    win.minimized = true;
                    win.el.classList.add("minimized");
                }
            }
        }

        bindWindowEvents(winObj) {
            const { el, id } = winObj;
            const titlebar = el.querySelector(".win-titlebar");

            el.addEventListener("pointerdown", () => this.focusWindow(id));

            el.querySelector(".win-ctrl-btn.minimize").addEventListener("click", (e) => {
                e.stopPropagation();
                this.minimizeWindow(id);
            });
            el.querySelector(".win-ctrl-btn.maximize").addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggleMaximize(id);
            });
            el.querySelector(".win-ctrl-btn.close").addEventListener("click", (e) => {
                e.stopPropagation();
                this.closeWindow(id);
            });

            titlebar.addEventListener("dblclick", (e) => {
                if (e.target.closest(".win-ctrl-btn") || isMobileShell()) return;
                this.toggleMaximize(id);
            });

            // Dragging + Magnetic Edge Snapping
            titlebar.addEventListener("pointerdown", (e) => {
                if (e.target.closest(".win-ctrl-btn") || isMobileShell() || e.button !== 0) return;
                e.preventDefault();
                this.focusWindow(id);

                if (winObj.maximized) {
                    this.toggleMaximize(id);
                }

                const startX = e.clientX;
                const startY = e.clientY;
                const startLeft = parseFloat(el.style.left) || 0;
                const startTop = parseFloat(el.style.top) || 0;
                const rect = el.getBoundingClientRect();
                const stage = this.getStageRect();
                let snapZone = null;

                const onMove = (ev) => {
                    const nextLeft = Math.max(0, Math.min(stage.w - 140, startLeft + (ev.clientX - startX)));
                    const nextTop = Math.max(6, Math.min(stage.h - 42, startTop + (ev.clientY - startY)));
                    el.style.left = `${nextLeft}px`;
                    el.style.top = `${nextTop}px`;

                    if (ev.clientX < 28) {
                        snapZone = "left";
                    } else if (ev.clientX > window.innerWidth - 28) {
                        snapZone = "right";
                    } else if (ev.clientY < stage.topBarH + 16) {
                        snapZone = "top";
                    } else {
                        snapZone = null;
                    }
                    this.renderSnapPreview(snapZone, stage);
                };

                const onUp = () => {
                    window.removeEventListener("pointermove", onMove);
                    window.removeEventListener("pointerup", onUp);
                    this.renderSnapPreview(null, stage);

                    if (snapZone) {
                        winObj.restoreRect = {
                            left: el.style.left,
                            top: el.style.top,
                            width: `${rect.width}px`,
                            height: `${rect.height}px`
                        };
                        const pad = 12;
                        if (snapZone === "left") {
                            el.style.left = `${pad}px`;
                            el.style.top = `${pad}px`;
                            el.style.width = `${Math.floor((stage.w - pad * 3) / 2)}px`;
                            el.style.height = `${stage.h - pad * 2}px`;
                        } else if (snapZone === "right") {
                            const halfW = Math.floor((stage.w - pad * 3) / 2);
                            el.style.left = `${halfW + pad * 2}px`;
                            el.style.top = `${pad}px`;
                            el.style.width = `${halfW}px`;
                            el.style.height = `${stage.h - pad * 2}px`;
                        } else if (snapZone === "top") {
                            this.toggleMaximize(id);
                        }
                    }
                };

                window.addEventListener("pointermove", onMove);
                window.addEventListener("pointerup", onUp);
            });

            // Resize handles
            el.querySelectorAll(".resize-handle").forEach((handle) => {
                handle.addEventListener("pointerdown", (e) => {
                    if (isMobileShell() || winObj.maximized) return;
                    e.preventDefault();
                    e.stopPropagation();
                    this.focusWindow(id);

                    const dir = handle.classList.contains("se") ? "se" : handle.classList.contains("e") ? "e" : "s";
                    const startX = e.clientX;
                    const startY = e.clientY;
                    const startW = el.offsetWidth;
                    const startH = el.offsetHeight;
                    const startL = parseFloat(el.style.left) || 0;
                    const startT = parseFloat(el.style.top) || 0;
                    const stage = this.getStageRect();

                    const onMove = (ev) => {
                        if (dir === "e" || dir === "se") {
                            const nextW = Math.max(340, Math.min(stage.w - startL - 10, startW + (ev.clientX - startX)));
                            el.style.width = `${nextW}px`;
                        }
                        if (dir === "s" || dir === "se") {
                            const nextH = Math.max(260, Math.min(stage.h - startT - 8, startH + (ev.clientY - startY)));
                            el.style.height = `${nextH}px`;
                        }
                    };

                    const onUp = () => {
                        window.removeEventListener("pointermove", onMove);
                        window.removeEventListener("pointerup", onUp);
                    };

                    window.addEventListener("pointermove", onMove);
                    window.addEventListener("pointerup", onUp);
                });
            });
        }

        renderSnapPreview(zone, stage) {
            if (!zone) {
                this.snapPreview.classList.add("hidden");
                return;
            }
            const pad = 12;
            this.snapPreview.classList.remove("hidden");
            if (zone === "left") {
                this.snapPreview.style.left = `${pad}px`;
                this.snapPreview.style.top = `${stage.topBarH + pad}px`;
                this.snapPreview.style.width = `${Math.floor((stage.w - pad * 3) / 2)}px`;
                this.snapPreview.style.height = `${stage.h - pad * 2}px`;
            } else if (zone === "right") {
                const halfW = Math.floor((stage.w - pad * 3) / 2);
                this.snapPreview.style.left = `${halfW + pad * 2}px`;
                this.snapPreview.style.top = `${stage.topBarH + pad}px`;
                this.snapPreview.style.width = `${halfW}px`;
                this.snapPreview.style.height = `${stage.h - pad * 2}px`;
            } else {
                this.snapPreview.style.left = `${pad}px`;
                this.snapPreview.style.top = `${stage.topBarH + pad}px`;
                this.snapPreview.style.width = `${stage.w - pad * 2}px`;
                this.snapPreview.style.height = `${stage.h - pad * 2}px`;
            }
        }

        focusWindow(id) {
            const target = this.windows.get(id);
            if (!target) return;
            this.topZ += 1;
            target.el.style.zIndex = String(this.topZ);
            for (const [winId, win] of this.windows.entries()) {
                win.el.classList.toggle("focused", winId === id);
            }
            this.focusedId = id;
            const activeLabel = document.getElementById("active-app-label");
            if (activeLabel) activeLabel.textContent = APP_REGISTRY[id].crumb;
            this.syncDockState();
        }

        minimizeWindow(id) {
            const win = this.windows.get(id);
            if (!win) return;
            win.minimized = true;
            win.el.classList.add("minimized");
            win.el.classList.remove("focused");
            if (this.focusedId === id) {
                this.focusedId = null;
                const activeLabel = document.getElementById("active-app-label");
                if (activeLabel) activeLabel.textContent = "~/desktop";
            }
            this.syncDockState();
        }

        toggleMaximize(id) {
            const win = this.windows.get(id);
            if (!win) return;
            const stage = this.getStageRect();
            const pad = 10;

            if (!win.maximized) {
                win.restoreRect = {
                    left: win.el.style.left,
                    top: win.el.style.top,
                    width: win.el.style.width,
                    height: win.el.style.height
                };
                win.el.style.left = `${pad}px`;
                win.el.style.top = `${pad}px`;
                win.el.style.width = `${stage.w - pad * 2}px`;
                win.el.style.height = `${stage.h - pad * 2}px`;
                win.maximized = true;
                win.el.classList.add("maximized");
            } else {
                if (win.restoreRect) {
                    win.el.style.left = win.restoreRect.left;
                    win.el.style.top = win.restoreRect.top;
                    win.el.style.width = win.restoreRect.width;
                    win.el.style.height = win.restoreRect.height;
                }
                win.maximized = false;
                win.el.classList.remove("maximized");
            }
            this.focusWindow(id);
        }

        closeWindow(id) {
            const win = this.windows.get(id);
            if (!win) return;
            win.el.remove();
            this.windows.delete(id);
            if (this.focusedId === id) {
                this.focusedId = null;
                const remaining = Array.from(this.windows.values()).filter((w) => !w.minimized);
                if (remaining.length > 0) {
                    this.focusWindow(remaining[remaining.length - 1].id);
                } else {
                    const activeLabel = document.getElementById("active-app-label");
                    if (activeLabel) activeLabel.textContent = "~/desktop";
                }
            }
            this.syncDockState();
        }

        toggleFromDock(id) {
            if (!this.windows.has(id)) {
                this.openApp(id);
                return;
            }
            const win = this.windows.get(id);
            if (win.minimized) {
                this.openApp(id);
            } else if (this.focusedId === id) {
                this.minimizeWindow(id);
            } else {
                this.focusWindow(id);
            }
        }

        tileWindows() {
            const visible = Array.from(this.windows.values()).filter((w) => !w.minimized);
            if (visible.length === 0) {
                showToast("No visible windows to tile");
                return;
            }
            if (isMobileShell()) {
                showToast("Mobile shell automatically fills viewport");
                return;
            }
            const stage = this.getStageRect();
            const leftPad = 114;
            const pad = 14;
            const usableW = stage.w - leftPad - pad;
            const usableH = stage.h - pad * 2;
            const cols = visible.length === 1 ? 1 : visible.length <= 4 ? 2 : 3;
            const rows = Math.ceil(visible.length / cols);
            const cellW = Math.floor((usableW - pad * (cols - 1)) / cols);
            const cellH = Math.floor((usableH - pad * (rows - 1)) / rows);

            visible.forEach((win, idx) => {
                const col = idx % cols;
                const row = Math.floor(idx / cols);
                win.maximized = false;
                win.el.classList.remove("maximized");
                win.el.style.left = `${leftPad + col * (cellW + pad)}px`;
                win.el.style.top = `${pad + row * (cellH + pad)}px`;
                win.el.style.width = `${cellW}px`;
                win.el.style.height = `${cellH}px`;
            });
            showToast(`Tiled ${visible.length} window${visible.length > 1 ? "s" : ""}`);
        }

        cascadeWindows() {
            const visible = Array.from(this.windows.values()).filter((w) => !w.minimized);
            if (visible.length === 0) {
                showToast("No visible windows to cascade");
                return;
            }
            if (isMobileShell()) return;
            const stage = this.getStageRect();
            visible.forEach((win, idx) => {
                const spec = APP_REGISTRY[win.id];
                const w = Math.min(spec.width, stage.w - 160);
                const h = Math.min(spec.height, stage.h - 60);
                win.maximized = false;
                win.el.classList.remove("maximized");
                win.el.style.left = `${Math.min(stage.w - w - 20, 126 + idx * 34)}px`;
                win.el.style.top = `${Math.min(stage.h - h - 14, 22 + idx * 30)}px`;
                win.el.style.width = `${w}px`;
                win.el.style.height = `${h}px`;
                this.focusWindow(win.id);
            });
            showToast("Cascaded open windows");
        }

        resetWorkspace() {
            for (const id of Array.from(this.windows.keys())) {
                this.closeWindow(id);
            }

            if (isMobileShell()) {
                this.openApp("about");
                return;
            }

            const stage = this.getStageRect();
            const leftMargin = 114;
            const gap = 16;
            const rightMargin = 20;
            const availW = stage.w - leftMargin - rightMargin - gap;
            const aboutW = Math.min(640, Math.max(420, Math.floor(availW * 0.54)));
            const termW = Math.min(560, Math.max(360, availW - aboutW));
            const winH = Math.min(548, stage.h - 32);

            this.openApp("about", { x: leftMargin, y: 16, width: aboutW, height: winH });
            this.openApp("terminal", {
                x: leftMargin + aboutW + gap,
                y: 16,
                width: termW,
                height: Math.min(416, Math.max(320, stage.h - 270))
            });
            this.focusWindow("terminal");
        }

        syncDockState() {
            document.querySelectorAll(".dock-item").forEach((btn) => {
                const id = btn.dataset.appId;
                const win = this.windows.get(id);
                btn.classList.toggle("open", Boolean(win));
                btn.classList.toggle("active", Boolean(win && !win.minimized && this.focusedId === id));
            });
        }
    }

    const wm = new WindowManager();

    // =========================================================================
    // 4. Editorial App Renderers
    // =========================================================================
    function renderAppBody(appId, container) {
        const data = state.data;
        if (appId === "about") return renderAboutApp(container, data);
        if (appId === "projects") return renderProjectsApp(container, data);
        if (appId === "stack") return renderStackApp(container, data);
        if (appId === "certs") return renderCertsApp(container, data);
        if (appId === "cv") return renderCvApp(container, data);
        if (appId === "contact") return renderContactApp(container, data);
        if (appId === "terminal") return renderTerminalApp(container);
    }

    function renderAboutApp(container, data) {
        const { profile, education, links, cv } = data;
        const offlineClass = isOfflineStatus(profile.status) ? "is-offline" : "";
        container.innerHTML = `
            <div class="about-banner">
                <img src="${escapeHtml(profile.banner)}" alt="Banner" />
            </div>
            <div class="about-profile-row">
                <div class="about-id">
                    <div class="avatar-wrap">
                        <img src="${escapeHtml(profile.avatar)}" alt="${escapeHtml(profile.name)}" />
                        <span class="avatar-online ${offlineClass}" title="${escapeHtml(profile.status)}"></span>
                    </div>
                    <div>
                        <h2 class="about-name">${escapeHtml(profile.name)}</h2>
                        <div class="about-role">${escapeHtml(profile.role)}</div>
                        <div class="about-loc">${escapeHtml(profile.location)} · ${escapeHtml(profile.status)}</div>
                    </div>
                </div>
                <div class="about-actions">
                    <a class="btn-secondary" href="${escapeHtml(cv.path)}" download="${escapeHtml(cv.downloadName || "")}">↓ Resume</a>
                    <button type="button" class="btn-primary" data-jump-app="contact">Get in touch</button>
                </div>
            </div>

            <div class="about-bio-section">
                <div class="section-eyebrow">About</div>
                <p class="about-bio-lead">${escapeHtml(profile.bio)}</p>
                <p class="about-bio-sub">${escapeHtml(profile.subBio)}</p>
            </div>

            <div class="about-grid-2">
                <div>
                    <div class="section-eyebrow">Education</div>
                    ${education.map((ed) => `
                        <div class="edu-item">
                            <div class="edu-degree">${escapeHtml(ed.degree)}</div>
                            <div class="edu-school">${escapeHtml(ed.school)} <span class="edu-period">/ ${escapeHtml(ed.period)}</span></div>
                            <p class="edu-desc">${escapeHtml(ed.description)}</p>
                        </div>
                    `).join("")}
                </div>
                <div>
                    <div class="section-eyebrow">Network</div>
                    <div class="social-list">
                        ${links.map((s) => `
                            <a class="social-link-row" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
                                <span>${escapeHtml(s.label)}</span>
                                <span class="social-handle">${escapeHtml(s.handle)} ↗</span>
                            </a>
                        `).join("")}
                    </div>
                </div>
            </div>

            <div class="gh-section">
                <div class="section-eyebrow">GitHub Contributions (@${escapeHtml(profile.githubUsername)})</div>
                <div class="gh-chart-wrap">
                    <img src="${escapeHtml(profile.githubChartUrl)}" alt="${escapeHtml(profile.name)} GitHub contributions" loading="lazy" />
                </div>
            </div>
        `;

        container.querySelector('[data-jump-app="contact"]')?.addEventListener("click", () => {
            wm.openApp("contact");
        });
    }

    function renderProjectsApp(container, data) {
        container.innerHTML = `
            <div class="app-toolbar">
                <div class="section-eyebrow" style="margin-bottom:0">Selected Work (${data.projects.length})</div>
                <input type="search" class="search-input" placeholder="Filter by title or tag..." aria-label="Filter projects" />
            </div>
            <div class="projects-grid"></div>
        `;

        const grid = container.querySelector(".projects-grid");
        const input = container.querySelector(".search-input");

        const getHost = (url) => {
            try {
                return new URL(url).hostname.replace(/^www\./, "");
            } catch {
                return "project";
            }
        };

        const draw = (q = "") => {
            const term = q.trim().toLowerCase();
            const items = data.projects.filter((p) =>
                !term ||
                p.name.toLowerCase().includes(term) ||
                p.description.toLowerCase().includes(term) ||
                p.tags.some((t) => t.toLowerCase().includes(term))
            );
            if (items.length === 0) {
                grid.innerHTML = `<p class="cert-meta">No projects matched "${escapeHtml(q)}".</p>`;
                return;
            }
            grid.innerHTML = items.map((p, idx) => {
                const hasImg = Boolean(p.image && p.image.trim());
                const mediaHtml = hasImg
                    ? `<div class="project-thumb"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" /></div>`
                    : `<div class="project-placeholder-bar"><span>${String(idx + 1).padStart(2, "0")}</span><span>${escapeHtml(getHost(p.url))}</span></div>`;
                return `
                    <a class="project-card ${hasImg ? "" : "no-thumb"}" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
                        ${mediaHtml}
                        <div class="project-info">
                            <div class="project-title">
                                <span>${escapeHtml(p.name)}</span>
                                <span class="project-arrow">↗</span>
                            </div>
                            <p class="project-desc">${escapeHtml(p.description)}</p>
                            <div class="tag-row">
                                ${p.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
                            </div>
                        </div>
                    </a>
                `;
            }).join("");
        };

        draw();
        input.addEventListener("input", () => draw(input.value));
    }

    function renderStackApp(container, data) {
        const categories = ["All", ...new Set(data.techStack.map((item) => item.category))];
        let activeCat = "All";

        container.innerHTML = `
            <div class="app-toolbar">
                <div class="section-eyebrow" style="margin-bottom:0">Tech Stack Matrix (<span id="stack-visible-count">${data.techStack.length}</span>)</div>
                <div class="filter-pills">
                    ${categories.map((cat) => `
                        <button type="button" class="filter-pill ${cat === "All" ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
                    `).join("")}
                </div>
            </div>
            <div class="stack-grid"></div>
        `;

        const grid = container.querySelector(".stack-grid");
        const countEl = container.querySelector("#stack-visible-count");

        const draw = () => {
            const filtered = activeCat === "All"
                ? data.techStack
                : data.techStack.filter((item) => item.category === activeCat);
            if (countEl) countEl.textContent = String(filtered.length);
            grid.innerHTML = filtered.map((item) => `
                <div class="stack-card" title="${escapeHtml(item.name)} — ${escapeHtml(item.category)}">
                    <span class="stack-icon"><i class="${escapeHtml(item.icon)}" aria-hidden="true"></i></span>
                    <span class="stack-name">${escapeHtml(item.name)}</span>
                    <span class="stack-cat">${escapeHtml(item.category)}</span>
                </div>
            `).join("");
        };

        draw();
        container.querySelectorAll(".filter-pill").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeCat = btn.dataset.cat;
                container.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
                draw();
            });
        });
    }

    function renderCertsApp(container, data) {
        container.innerHTML = `
            <div class="section-eyebrow">Verified Credentials (${data.certifications.length})</div>
            <div class="certs-list">
                ${data.certifications.map((c) => `
                    <article class="cert-row">
                        <div class="cert-top">
                            <h3 class="cert-title">${escapeHtml(c.title)}</h3>
                            <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
                        </div>
                        <div class="cert-meta">${escapeHtml(c.date)}</div>
                        <div class="cert-id-row">
                            <span>Yeterlilik Kimliği: <strong>${escapeHtml(c.credentialId)}</strong></span>
                            <button type="button" class="copy-mini-btn" data-copy="${escapeHtml(c.credentialId)}">Copy ID</button>
                        </div>
                        <div class="cert-footer">
                            <div class="tag-row" style="padding-top:0">
                                ${c.skills.map((s) => `<span class="tag-chip">${escapeHtml(s)}</span>`).join("")}
                            </div>
                            <a class="cert-verify-link" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">Yeterlilik belgesini göster ↗</a>
                        </div>
                    </article>
                `).join("")}
            </div>
        `;

        container.querySelectorAll(".copy-mini-btn").forEach((btn) => {
            btn.addEventListener("click", () => copyToClipboard(btn.dataset.copy, "Credential ID copied"));
        });
    }

    function renderCvApp(container, data) {
        const { cv, profile, education, techStack, projects, certifications } = data;
        const websiteUrl = getLinkById(data, "website")?.url || "https://yolster.me";
        container.innerHTML = `
            <div class="cv-toolbar">
                <div class="cv-path-label">Source Path: <strong>${escapeHtml(cv.path)}</strong></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <a class="btn-secondary" href="${escapeHtml(cv.path)}" target="_blank" rel="noopener noreferrer">Open in New Tab ↗</a>
                    <a class="btn-primary" href="${escapeHtml(cv.path)}" download="${escapeHtml(cv.downloadName || "")}">↓ Download CV</a>
                </div>
            </div>
            <div id="cv-viewer-slot">
                <div class="cv-sheet">
                    <div class="cv-sheet-header">
                        <div>
                            <h2 class="cv-masthead-name">${escapeHtml(profile.name)}</h2>
                            <div style="color:var(--accent-primary);font-size:13px;font-weight:600;margin-top:4px">${escapeHtml(profile.role)} · ${escapeHtml(profile.location)}</div>
                        </div>
                        <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-secondary);text-align:right">
                            <div>${escapeHtml(websiteUrl)}</div>
                            <div>github.com/${escapeHtml(profile.githubUsername)}</div>
                        </div>
                    </div>
                    <div>
                        <div class="section-eyebrow">Profile</div>
                        <p style="font-size:13px;line-height:1.6;color:var(--text-secondary)">${escapeHtml(profile.bio)} ${escapeHtml(profile.subBio)}</p>
                    </div>
                    <div>
                        <div class="section-eyebrow">Education</div>
                        ${education.map((e) => `
                            <div style="font-size:13px"><strong>${escapeHtml(e.degree)}</strong> — ${escapeHtml(e.school)} (${escapeHtml(e.period)})</div>
                            <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">${escapeHtml(e.description)}</div>
                        `).join("")}
                    </div>
                    <div>
                        <div class="section-eyebrow">Technical Skills</div>
                        <div class="tag-row">
                            ${techStack.map((t) => `<span class="tag-chip">${escapeHtml(t.name)}</span>`).join("")}
                        </div>
                    </div>
                    <div>
                        <div class="section-eyebrow">Projects &amp; Certifications</div>
                        <div style="font-size:12.5px;color:var(--text-secondary);display:flex;flex-direction:column;gap:5px">
                            ${projects.map((p) => `<div>• <strong>${escapeHtml(p.name)}</strong> — ${escapeHtml(p.description)}</div>`).join("")}
                            ${certifications.map((c) => `<div>✓ <strong>${escapeHtml(c.title)}</strong> (${escapeHtml(c.issuer)})</div>`).join("")}
                        </div>
                    </div>
                </div>
            </div>
        `;

        if (window.location.protocol.startsWith("http")) {
            fetch(cv.path, { method: "HEAD" })
                .then((res) => {
                    const type = res.headers.get("content-type") || "";
                    if (res.ok && type.includes("pdf")) {
                        const slot = container.querySelector("#cv-viewer-slot");
                        if (slot) {
                            slot.innerHTML = `<iframe class="cv-iframe" src="${escapeHtml(cv.path)}" title="Resume PDF Preview"></iframe>`;
                        }
                    }
                })
                .catch(() => {});
        }
    }

    function renderContactApp(container, data) {
        const { links, contact } = data;
        container.innerHTML = `
            <div class="section-eyebrow">Correspondence</div>
            <div class="contact-layout">
                <form class="contact-form" action="${escapeHtml(contact.formAction)}" method="POST">
                    <input class="form-field" type="text" name="name" placeholder="Your Name" required />
                    <input class="form-field" type="email" name="email" placeholder="Your Email" required />
                    <textarea class="form-field" name="message" placeholder="Have a project in mind? Send me a message!" required></textarea>
                    <button type="submit" class="btn-primary">Send Message →</button>
                </form>
                <div>
                    <div class="section-eyebrow">Direct Channels</div>
                    <div>
                        ${links.map((s) => `
                            <div class="contact-channel-row">
                                <a class="contact-channel-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
                                    <strong>${escapeHtml(s.label)}</strong>
                                    <div class="social-handle">${escapeHtml(s.handle)} ↗</div>
                                </a>
                                <button type="button" class="copy-mini-btn" data-copy-url="${escapeHtml(s.url)}">Copy</button>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </div>
        `;

        container.querySelectorAll("[data-copy-url]").forEach((btn) => {
            btn.addEventListener("click", () => copyToClipboard(btn.dataset.copyUrl, "URL copied"));
        });
    }

    // =========================================================================
    // 5. Interactive Terminal (YolsterSH) with Clickable Link Engine
    // =========================================================================
    function linkifyText(text) {
        const urlRegex = /(https?:\/\/[^\s<>"]+|mailto:[^\s<>"]+)/g;
        let out = "";
        let lastIndex = 0;
        let match;
        while ((match = urlRegex.exec(text)) !== null) {
            out += escapeHtml(text.slice(lastIndex, match.index));
            const rawUrl = match[0];
            out += `<a class="term-link" href="${escapeHtml(rawUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(rawUrl)}</a>`;
            lastIndex = urlRegex.lastIndex;
        }
        out += escapeHtml(text.slice(lastIndex));
        return out;
    }

    function formatTerminalParts(parts) {
        if (typeof parts === "string") {
            return linkifyText(parts);
        }
        if (!Array.isArray(parts)) {
            return "";
        }
        return parts
            .map((part) => {
                if (typeof part === "string") return linkifyText(part);
                if (part && typeof part === "object" && part.href) {
                    const dlAttr = part.download ? ` download="${escapeHtml(part.download)}"` : "";
                    return `<a class="term-link" href="${escapeHtml(part.href)}" target="_blank" rel="noopener noreferrer"${dlAttr}>${escapeHtml(part.text || part.href)}</a>`;
                }
                return "";
            })
            .join("");
    }

    function renderTerminalApp(container) {
        container.innerHTML = `
            <div class="term-shell">
                <div class="term-output" id="term-output"></div>
                <div class="term-hints">
                    <button type="button" class="term-hint-chip" data-cmd="help">help</button>
                    <button type="button" class="term-hint-chip" data-cmd="neofetch">neofetch</button>
                    <button type="button" class="term-hint-chip" data-cmd="links">links</button>
                    <button type="button" class="term-hint-chip" data-cmd="projects">projects</button>
                    <button type="button" class="term-hint-chip" data-cmd="certs">certs</button>
                    <button type="button" class="term-hint-chip" data-cmd="stack">stack</button>
                    <button type="button" class="term-hint-chip" data-cmd="cv">cv</button>
                </div>
                <form class="term-input-row" autocomplete="off">
                    <span class="term-prompt-badge">arda@yolster</span><span class="term-prompt-path">:~$</span>
                    <input class="term-input" type="text" placeholder="Type a command (try 'links' or 'help')..." spellcheck="false" autocomplete="off" />
                </form>
            </div>
        `;

        const outputEl = container.querySelector("#term-output");
        const formEl = container.querySelector(".term-input-row");
        const inputEl = container.querySelector(".term-input");
        const shellEl = container.querySelector(".term-shell");

        const appendLine = (parts, cls = "") => {
            const line = document.createElement("div");
            line.className = `term-line ${cls}`.trim();
            line.innerHTML = formatTerminalParts(parts);
            outputEl.appendChild(line);
            outputEl.scrollTop = outputEl.scrollHeight;
            state.terminalOutputLines.push({ parts, cls });
        };

        const appendRawEcho = (cmd) => {
            const line = document.createElement("div");
            line.className = "term-line cmd-echo";
            line.innerHTML = `<span class="term-prompt-badge">arda@yolster</span><span class="term-prompt-path">:~$</span> ${escapeHtml(cmd)}`;
            outputEl.appendChild(line);
            outputEl.scrollTop = outputEl.scrollHeight;
        };

        // Click on terminal focuses input EXCEPT when clicking links, buttons, or selecting text
        shellEl.addEventListener("click", (e) => {
            if (e.target.closest("a, button")) return;
            if (window.getSelection()?.toString()) return;
            inputEl.focus();
        });

        container.querySelectorAll(".term-hint-chip").forEach((chip) => {
            chip.addEventListener("click", () => {
                runCommand(chip.dataset.cmd);
                inputEl.focus();
            });
        });

        const virtualFiles = () => {
            const d = state.data;
            const websiteUrl = getLinkById(d, "website")?.url || "";
            const githubUrl = getLinkById(d, "github")?.url || "";
            return {
                "README.md": [
                    `# ${d.meta.osName} v${d.meta.version}`,
                    `${d.profile.bio}`,
                    `Website: ${websiteUrl} | GitHub: ${githubUrl}`
                ],
                "portfolio.json": [JSON.stringify(d, null, 2)],
                "links.txt": [
                    ...d.links.map((s) => `${s.label.padEnd(10, " ")} -> ${s.url}`),
                    `CV         -> ${d.cv.path}`
                ],
                "projects.json": [JSON.stringify(d.projects.map((p) => ({ name: p.name, url: p.url })), null, 2)],
                "certs.json": [JSON.stringify(d.certifications.map((c) => ({ title: c.title, url: c.url })), null, 2)],
                "stack.txt": [d.techStack.map((t) => `${t.name} (${t.category})`).join(", ")],
                "cv.pdf": [`Path: ${d.cv.path} — run 'cv --open' or click: `, { text: `Download ${d.cv.downloadName}`, href: d.cv.path, download: d.cv.downloadName }]
            };
        };

        const runCommand = async (rawInput) => {
            const trimmed = rawInput.trim();
            if (!trimmed) return;

            state.terminalHistory.push(trimmed);
            state.terminalHistoryIndex = state.terminalHistory.length;
            appendRawEcho(trimmed);

            const parts = trimmed.split(/\s+/);
            const cmd = parts[0].toLowerCase();
            const args = parts.slice(1);
            const argStr = trimmed.slice(parts[0].length).trim();
            const d = state.data;
            const websiteUrl = getLinkById(d, "website")?.url;
            const githubUrl = getLinkById(d, "github")?.url;
            const linkedinUrl = getLinkById(d, "linkedin")?.url;

            switch (cmd) {
                case "help":
                    appendLine("YOLSTER.OS Shell Commands:", "accent");
                    appendLine("  whoami / about         - Profile, OMU education & links");
                    appendLine("  neofetch               - System summary & clickable links");
                    appendLine("  links                  - Show clickable GitHub, LinkedIn, CV links");
                    appendLine("  projects               - List portfolio projects (clickable)");
                    appendLine("  certs                  - List certifications & verify URLs");
                    appendLine("  stack                  - List all 15 technologies (incl. Docker & Golang)");
                    appendLine("  cv [--open]            - Download/view Resume path from JSON");
                    appendLine("  ls | cat <file>        - Browse virtual portfolio files (incl. portfolio.json)");
                    appendLine("  reload | loadjson      - Reload data/portfolio.json or pick a local .json file");
                    appendLine("  open <app>             - Launch app (about, projects, stack, certs, cv, contact)");
                    appendLine("  theme <name>           - Switch theme (noir | atelier | sage)");
                    appendLine("  tile | cascade | reset - Arrange desktop windows");
                    appendLine("  echo <text>            - Echo text (URLs automatically become clickable)");
                    appendLine("  clear                  - Clear terminal screen");
                    break;

                case "neofetch":
                    appendLine("   __  ______  __   _____________________  ____  _____", "accent");
                    appendLine("   \\ \\/ / __ \\/ /  / ___/_  __/ ____/ __ \\/ __ \\/ ___/", "accent");
                    appendLine("    \\  / / / / /   \\__ \\ / / / __/ / /_/ / / / /\\__ \\ ", "accent");
                    appendLine("    / / /_/ / /______/ // / / /___/ _, _/ /_/ /___/ / ", "accent");
                    appendLine("   /_/\\____/_____/____//_/ /_____/_/ |_|\\____//____/  ", "accent");
                    appendLine(`  User      : ${d.profile.handle}@yolster.me (${d.profile.name})`);
                    appendLine(`  Role      : ${d.profile.role} — ${d.education[0]?.school || "OMU"}`);
                    appendLine(`  Status    : ${d.profile.status}`);
                    appendLine(`  Theme     : ${state.theme}`);
                    appendLine(`  Stack     : ${d.techStack.length} technologies (Docker & Golang included)`);
                    if (websiteUrl) appendLine(["  Web       : ", { text: websiteUrl, href: websiteUrl }]);
                    if (githubUrl) appendLine(["  GitHub    : ", { text: githubUrl, href: githubUrl }]);
                    if (linkedinUrl) appendLine(["  LinkedIn  : ", { text: linkedinUrl, href: linkedinUrl }]);
                    break;

                case "whoami":
                case "about":
                    appendLine(`${d.profile.name} (@${d.profile.handle}) — ${d.profile.role}`, "accent");
                    appendLine(d.profile.bio);
                    if (d.education[0]) {
                        appendLine(`Education: ${d.education[0].degree} @ ${d.education[0].school} (${d.education[0].period})`, "warn");
                    }
                    {
                        const quick = [];
                        if (githubUrl) quick.push("GitHub: ", { text: githubUrl, href: githubUrl });
                        if (linkedinUrl) {
                            if (quick.length) quick.push("  |  ");
                            quick.push("LinkedIn: ", { text: "Profile", href: linkedinUrl });
                        }
                        if (quick.length) appendLine(quick);
                    }
                    break;

                case "links":
                    appendLine("Clickable External Links & Resources:", "accent");
                    d.links.forEach((s) => {
                        appendLine([`  • ${s.label.padEnd(10, " ")}: `, { text: s.url, href: s.url }]);
                    });
                    appendLine(["  • Resume/CV : ", { text: `${d.cv.path} (${d.cv.downloadName})`, href: d.cv.path, download: d.cv.downloadName }]);
                    break;

                case "projects":
                    appendLine(`Selected Work (${d.projects.length}):`, "accent");
                    d.projects.forEach((p, i) => {
                        appendLine([`  ${i + 1}. ${p.name} — ${p.description} `, { text: p.url, href: p.url }]);
                    });
                    break;

                case "certs":
                    appendLine(`Verified Certifications (${d.certifications.length}):`, "accent");
                    d.certifications.forEach((c, i) => {
                        appendLine([`  ${i + 1}. ${c.title} (${c.issuer}) — `, { text: c.url, href: c.url }]);
                    });
                    break;

                case "stack": {
                    appendLine(`Tech Stack (${d.techStack.length} items):`, "accent");
                    const grouped = {};
                    d.techStack.forEach((t) => {
                        grouped[t.category] = grouped[t.category] || [];
                        grouped[t.category].push(t.name);
                    });
                    Object.entries(grouped).forEach(([cat, names]) => {
                        appendLine(`  ${cat.padEnd(16, " ")}: ${names.join(", ")}`);
                    });
                    break;
                }

                case "cv":
                case "resume":
                    appendLine(["Resume path: ", { text: d.cv.path, href: d.cv.path }, "  |  ", { text: `Download ${d.cv.downloadName}`, href: d.cv.path, download: d.cv.downloadName }], "success");
                    if (args.includes("--open")) {
                        wm.openApp("cv");
                    }
                    break;

                case "ls":
                    appendLine(Object.keys(virtualFiles()).join("   "), "accent");
                    break;

                case "cat": {
                    const target = args[0];
                    const files = virtualFiles();
                    if (!target) {
                        appendLine("Usage: cat <filename> (run 'ls' to list files)", "warn");
                    } else if (!files[target]) {
                        appendLine(`cat: ${target}: No such file`, "error");
                    } else {
                        const content = files[target];
                        if (target === "cv.pdf") {
                            appendLine(content);
                        } else {
                            content.forEach((line) => appendLine(line));
                        }
                    }
                    break;
                }

                case "open": {
                    const app = (args[0] || "").toLowerCase();
                    if (!APP_REGISTRY[app]) {
                        appendLine(`Unknown app '${app}'. Available: ${Object.keys(APP_REGISTRY).join(", ")}`, "error");
                    } else {
                        wm.openApp(app);
                        appendLine(`Launched ${APP_REGISTRY[app].title} (${APP_REGISTRY[app].crumb})`, "success");
                    }
                    break;
                }

                case "theme": {
                    const normalized = normalizeTheme(args[0]);
                    if (normalized) {
                        setTheme(normalized);
                        appendLine(`Theme switched to '${normalized}'.`, "success");
                    } else {
                        appendLine("Usage: theme <noir|atelier|sage>", "warn");
                    }
                    break;
                }

                case "tile":
                    wm.tileWindows();
                    appendLine("Tiled visible windows.", "success");
                    break;

                case "cascade":
                    wm.cascadeWindows();
                    appendLine("Cascaded visible windows.", "success");
                    break;

                case "reset":
                    wm.resetWorkspace();
                    break;

                case "echo":
                    appendLine(argStr || "");
                    break;

                case "reload":
                    await loadPortfolioData();
                    rerenderOpenWindows();
                    if (state.dataLoadStatus === "json") {
                        appendLine("Reloaded data/portfolio.json and refreshed all windows.", "success");
                    } else if (state.dataLoadStatus === "file-fallback") {
                        appendLine("Browser blocked fetch() on file://. Serve via HTTP or run 'loadjson' to pick portfolio.json.", "warn");
                    } else {
                        appendLine(`Failed to load data/portfolio.json: ${state.dataLoadError}`, "error");
                    }
                    break;

                case "loadjson": {
                    const picker = document.createElement("input");
                    picker.type = "file";
                    picker.accept = ".json,application/json";
                    picker.addEventListener("change", async () => {
                        const file = picker.files?.[0];
                        if (!file) return;
                        try {
                            const text = await file.text();
                            const parsed = JSON.parse(text);
                            state.data = normalizePortfolioData(parsed);
                            state.usingFallback = false;
                            state.dataLoadStatus = "json";
                            state.dataLoadError = "";
                            applyPortfolioDataToChrome();
                            rerenderOpenWindows();
                            appendLine(`Loaded ${file.name} and refreshed open windows.`, "success");
                        } catch (err) {
                            appendLine(`Invalid JSON in ${file.name}: ${err.message}`, "error");
                        }
                    });
                    picker.click();
                    break;
                }

                case "clear":
                    outputEl.innerHTML = "";
                    state.terminalOutputLines = [];
                    break;

                default:
                    appendLine(`yolstersh: command not found: ${cmd}. Type 'help' for commands.`, "error");
            }
        };

        formEl.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = inputEl.value;
            inputEl.value = "";
            runCommand(val);
        });

        const allCommands = ["help", "neofetch", "whoami", "about", "links", "projects", "certs", "stack", "cv", "resume", "ls", "cat", "reload", "loadjson", "open", "theme", "tile", "cascade", "reset", "echo", "clear"];
        inputEl.addEventListener("keydown", (e) => {
            if (e.key === "ArrowUp") {
                e.preventDefault();
                if (state.terminalHistory.length === 0) return;
                state.terminalHistoryIndex = Math.max(0, state.terminalHistoryIndex - 1);
                inputEl.value = state.terminalHistory[state.terminalHistoryIndex] || "";
            } else if (e.key === "ArrowDown") {
                e.preventDefault();
                if (state.terminalHistoryIndex >= state.terminalHistory.length - 1) {
                    state.terminalHistoryIndex = state.terminalHistory.length;
                    inputEl.value = "";
                } else {
                    state.terminalHistoryIndex += 1;
                    inputEl.value = state.terminalHistory[state.terminalHistoryIndex] || "";
                }
            } else if (e.key === "Tab") {
                e.preventDefault();
                const val = inputEl.value.trim();
                const tokens = val.split(/\s+/);
                if (tokens.length === 1) {
                    const match = allCommands.find((c) => c.startsWith(tokens[0].toLowerCase()));
                    if (match) inputEl.value = `${match} `;
                } else if (tokens[0] === "open") {
                    const match = Object.keys(APP_REGISTRY).find((a) => a.startsWith((tokens[1] || "").toLowerCase()));
                    if (match) inputEl.value = `open ${match}`;
                } else if (tokens[0] === "cat") {
                    const match = Object.keys(virtualFiles()).find((f) => f.toLowerCase().startsWith((tokens[1] || "").toLowerCase()));
                    if (match) inputEl.value = `cat ${match}`;
                } else if (tokens[0] === "theme") {
                    const match = THEMES.find((t) => t.startsWith((tokens[1] || "").toLowerCase()));
                    if (match) inputEl.value = `theme ${match}`;
                }
            }
        });

        // Welcome MOTD
        const statusBanner =
            state.dataLoadStatus === "json"
                ? "data/portfolio.json mounted"
                : state.dataLoadStatus === "file-fallback"
                    ? "file:// snapshot (serve via HTTP or run 'loadjson')"
                    : `JSON load error (${state.dataLoadError}) — fallback active`;
        appendLine(`YolsterSH v${state.data.meta.version} — ${statusBanner}`, state.dataLoadStatus === "error" ? "error" : "accent");
        appendLine("Tip: All URLs in this terminal are directly clickable.", "muted");
        const quickLinks = ["Quick Links -> "];
        const gh = getLinkById(state.data, "github");
        const li = getLinkById(state.data, "linkedin");
        if (gh) quickLinks.push({ text: gh.label, href: gh.url });
        if (li) {
            if (quickLinks.length > 1) quickLinks.push(" · ");
            quickLinks.push({ text: li.label, href: li.url });
        }
        if (quickLinks.length > 1) quickLinks.push(" · ");
        quickLinks.push({ text: "Download CV", href: state.data.cv.path, download: state.data.cv.downloadName });
        appendLine(quickLinks);
        appendLine("Try: help, links, projects, certs, stack, cat portfolio.json, echo https://yolster.me", "muted");
    }

    // =========================================================================
    // 6. Desktop Shortcuts, Dock, TopBar, Theme, Palette & Context Menu
    // =========================================================================
    function buildDesktopAndDock() {
        const desktopEl = document.getElementById("desktop-icons");
        const dockEl = document.getElementById("dock");
        const appsOrder = ["about", "projects", "stack", "certs", "terminal", "cv", "contact"];

        desktopEl.innerHTML = appsOrder.map((id) => {
            const app = APP_REGISTRY[id];
            return `
                <button type="button" class="desktop-shortcut" data-open-app="${id}">
                    <span class="shortcut-cap">${APP_ICONS[id]}</span>
                    <span class="shortcut-label">${escapeHtml(app.shortLabel)}</span>
                </button>
            `;
        }).join("");

        dockEl.innerHTML = appsOrder.map((id, idx) => {
            const app = APP_REGISTRY[id];
            const sep = idx === 4 ? `<span class="dock-sep" aria-hidden="true"></span>` : "";
            return `
                ${sep}
                <button type="button" class="dock-item" data-app-id="${id}" data-tooltip="${escapeHtml(app.title)}" aria-label="${escapeHtml(app.title)}">
                    ${APP_ICONS[id]}
                    <span class="dock-dot"></span>
                </button>
            `;
        }).join("");

        document.querySelectorAll("[data-open-app]").forEach((btn) => {
            btn.addEventListener("click", () => wm.openApp(btn.dataset.openApp));
        });

        dockEl.querySelectorAll(".dock-item").forEach((btn) => {
            btn.addEventListener("click", () => wm.toggleFromDock(btn.dataset.appId));
        });
    }

    function setTheme(themeName) {
        const normalized = normalizeTheme(themeName) || "noir";
        state.theme = normalized;
        document.documentElement.setAttribute("data-theme", normalized);
        try {
            localStorage.setItem("yolster_theme", normalized);
        } catch {}
        document.querySelectorAll(".theme-swatch").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.themeSet === normalized);
        });
        showToast(`Theme: ${normalized}`);
    }

    function initTopBarAndMenus() {
        document.querySelectorAll(".theme-swatch").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.themeSet === state.theme);
            btn.addEventListener("click", () => setTheme(btn.dataset.themeSet));
        });

        document.querySelectorAll(".layout-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const action = btn.dataset.layout;
                if (action === "tile") wm.tileWindows();
                if (action === "cascade") wm.cascadeWindows();
                if (action === "reset") wm.resetWorkspace();
            });
        });

        const sysBtn = document.getElementById("sys-menu-btn");
        const sysMenu = document.getElementById("sys-menu-dropdown");

        sysBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const open = sysMenu.classList.toggle("hidden");
            sysBtn.setAttribute("aria-expanded", String(!open));
        });

        sysMenu.querySelectorAll(".dropdown-item").forEach((item) => {
            item.addEventListener("click", () => {
                sysMenu.classList.add("hidden");
                const act = item.dataset.action;
                if (act === "open-about") wm.openApp("about");
                if (act === "open-terminal") wm.openApp("terminal");
                if (act === "tile") wm.tileWindows();
                if (act === "cascade") wm.cascadeWindows();
                if (act === "reset") wm.resetWorkspace();
                if (act === "replay-boot") runBootScreen(true);
            });
        });

        document.addEventListener("click", () => {
            sysMenu.classList.add("hidden");
            document.getElementById("context-menu").classList.add("hidden");
        });
    }

    function initContextMenu() {
        const stage = document.getElementById("desktop-stage");
        const menu = document.getElementById("context-menu");

        stage.addEventListener("contextmenu", (e) => {
            if (e.target.closest(".os-window")) return;
            e.preventDefault();
            const x = Math.min(window.innerWidth - 210, e.clientX);
            const y = Math.min(window.innerHeight - 280, e.clientY);
            menu.style.left = `${x}px`;
            menu.style.top = `${y}px`;
            menu.classList.remove("hidden");
        });

        menu.querySelectorAll(".context-item").forEach((item) => {
            item.addEventListener("click", () => {
                menu.classList.add("hidden");
                const act = item.dataset.ctx;
                if (act === "open-terminal") wm.openApp("terminal");
                if (act === "open-about") wm.openApp("about");
                if (act === "open-stack") wm.openApp("stack");
                if (act === "open-cv") wm.openApp("cv");
                if (act === "tile") wm.tileWindows();
                if (act === "cascade") wm.cascadeWindows();
                if (act === "reset") wm.resetWorkspace();
                if (act === "cycle-theme") {
                    const next = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length];
                    setTheme(next);
                }
            });
        });
    }

    function initCommandPalette() {
        const modal = document.getElementById("command-palette");
        const input = document.getElementById("palette-input");
        const resultsEl = document.getElementById("palette-results");
        const trigger = document.getElementById("cmd-palette-trigger");
        let selectedIdx = 0;

        const buildEntries = () => {
            const d = state.data;
            const entries = [];
            Object.values(APP_REGISTRY).forEach((app) => {
                entries.push({
                    title: `Open ${app.title}`,
                    sub: app.crumb,
                    kind: "APP",
                    action: () => wm.openApp(app.id)
                });
            });
            d.projects.forEach((p) => {
                entries.push({
                    title: p.name,
                    sub: p.description,
                    kind: "PROJECT",
                    action: () => window.open(p.url, "_blank", "noopener,noreferrer")
                });
            });
            d.certifications.forEach((c) => {
                entries.push({
                    title: `${c.title} (${c.issuer})`,
                    sub: `Credential: ${c.credentialId}`,
                    kind: "CERT",
                    action: () => window.open(c.url, "_blank", "noopener,noreferrer")
                });
            });
            d.techStack.forEach((t) => {
                entries.push({
                    title: t.name,
                    sub: `${t.category} — Tech Stack`,
                    kind: "TECH",
                    action: () => wm.openApp("stack")
                });
            });
            [
                { id: "noir", label: "Noir (Warm Carbon)" },
                { id: "atelier", label: "Atelier (Swiss Linen)" },
                { id: "sage", label: "Sage (Nordic Moss)" }
            ].forEach((th) => {
                entries.push({
                    title: `Switch Theme: ${th.label}`,
                    sub: "Change studio visual theme",
                    kind: "THEME",
                    action: () => setTheme(th.id)
                });
            });
            entries.push(
                { title: "Tile Windows", sub: "Arrange visible windows in grid", kind: "LAYOUT", action: () => wm.tileWindows() },
                { title: "Cascade Windows", sub: "Stack visible windows diagonally", kind: "LAYOUT", action: () => wm.cascadeWindows() },
                { title: "Download Resume / CV", sub: d.cv.path, kind: "FILE", action: () => wm.openApp("cv") }
            );
            return entries;
        };

        let currentList = [];

        const renderResults = () => {
            const q = input.value.trim().toLowerCase();
            const entries = buildEntries();
            currentList = entries.filter((e) => !q || e.title.toLowerCase().includes(q) || e.sub.toLowerCase().includes(q) || e.kind.toLowerCase().includes(q));
            selectedIdx = Math.min(selectedIdx, Math.max(0, currentList.length - 1));

            if (currentList.length === 0) {
                resultsEl.innerHTML = `<div class="palette-item-sub" style="padding:12px">No matching items.</div>`;
                return;
            }
            resultsEl.innerHTML = currentList.slice(0, 12).map((item, idx) => `
                <button type="button" class="palette-item ${idx === selectedIdx ? "selected" : ""}" data-idx="${idx}">
                    <div>
                        <div class="palette-item-title">${escapeHtml(item.title)}</div>
                        <div class="palette-item-sub">${escapeHtml(item.sub)}</div>
                    </div>
                    <span class="palette-kind">${escapeHtml(item.kind)}</span>
                </button>
            `).join("");

            resultsEl.querySelectorAll(".palette-item").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const item = currentList[Number(btn.dataset.idx)];
                    closePalette();
                    item?.action();
                });
            });
        };

        const openPalette = () => {
            modal.classList.remove("hidden");
            input.value = "";
            selectedIdx = 0;
            renderResults();
            input.focus();
        };

        const closePalette = () => {
            modal.classList.add("hidden");
        };

        trigger.addEventListener("click", openPalette);
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closePalette();
        });
        input.addEventListener("input", () => {
            selectedIdx = 0;
            renderResults();
        });
        input.addEventListener("keydown", (e) => {
            const visibleCount = Math.min(12, currentList.length);
            if (e.key === "ArrowDown") {
                e.preventDefault();
                selectedIdx = (selectedIdx + 1) % Math.max(1, visibleCount);
                renderResults();
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                selectedIdx = (selectedIdx - 1 + Math.max(1, visibleCount)) % Math.max(1, visibleCount);
                renderResults();
            } else if (e.key === "Enter") {
                e.preventDefault();
                const chosen = currentList[selectedIdx];
                if (chosen) {
                    closePalette();
                    chosen.action();
                }
            }
        });

        window.addEventListener("keydown", (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                if (modal.classList.contains("hidden")) openPalette();
                else closePalette();
            } else if (e.key === "Escape") {
                closePalette();
                document.getElementById("sys-menu-dropdown").classList.add("hidden");
                document.getElementById("context-menu").classList.add("hidden");
            }
        });
    }

    function initClockAndUptime() {
        const clockEl = document.getElementById("live-clock");
        const uptimeEl = document.getElementById("hud-uptime");

        const tick = () => {
            const now = new Date();
            const hh = String(now.getHours()).padStart(2, "0");
            const mm = String(now.getMinutes()).padStart(2, "0");
            if (clockEl) {
                clockEl.textContent = `${hh}:${mm}`;
                clockEl.setAttribute("datetime", now.toISOString());
            }
            if (uptimeEl) {
                const secs = Math.floor((Date.now() - state.bootTimestamp) / 1000);
                const um = String(Math.floor(secs / 60)).padStart(2, "0");
                const us = String(secs % 60).padStart(2, "0");
                uptimeEl.textContent = `${um}:${us}`;
            }
        };
        tick();
        setInterval(tick, 1000);
    }

    function runBootScreen(force = false) {
        const bootEl = document.getElementById("boot-screen");
        const skipBtn = document.getElementById("boot-skip");
        const bar = document.getElementById("boot-progress-bar");
        if (!bootEl) return;

        let alreadyBooted = false;
        try {
            alreadyBooted = sessionStorage.getItem("yolster_booted") === "1";
        } catch {}

        if (alreadyBooted && !force) {
            bootEl.classList.add("boot-done");
            return;
        }

        bootEl.classList.remove("boot-done");
        if (bar) {
            bar.style.animation = "none";
            void bar.offsetWidth;
            bar.style.animation = "";
        }

        const finish = () => {
            bootEl.classList.add("boot-done");
            try {
                sessionStorage.setItem("yolster_booted", "1");
            } catch {}
        };

        const timer = setTimeout(finish, 950);
        skipBtn.onclick = () => {
            clearTimeout(timer);
            finish();
        };
    }

    // =========================================================================
    // 7. Bootstrap
    // =========================================================================
    document.addEventListener("DOMContentLoaded", async () => {
        runBootScreen(false);
        await loadPortfolioData();
        new DesktopCanvas(document.getElementById("desktop-canvas"));
        buildDesktopAndDock();
        initTopBarAndMenus();
        initContextMenu();
        initCommandPalette();
        initClockAndUptime();
        wm.resetWorkspace();
    });
})();
