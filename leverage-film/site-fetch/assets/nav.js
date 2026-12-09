/* leverage computer — shared runtime
   header · site index · footer · themes · single-key nav · command line */
(function () {
	"use strict";

	var THEMES = [
		"light",
		"dark",
		"cursor",
		"tokyo",
		"nord",
		"gruvbox",
		"catppuccin",
		"dracula",
		"one-dark",
		"solarized",
		"rose-pine",
		"vesper",
		"github",
	];
	var ROUTES = {
		t: "/thesis/",
		d: "/download/",
		h: "/",
		c: "/careers/",
		l: "/changelog/",
		p: "/pricing/",
	};
	var PAGES = [
		["/", "home"],
		["/thesis/", "the thesis"],
		["/teams/", "work in the open"],
		["/git/", "git under everything"],
		["/harnesses/", "every harness, one workspace"],
		["/compute/", "the computer underneath"],
		["/governance/", "ai governance built in"],
		["/automations/", "always on"],
		["/pricing/", "pricing"],
		["/startups/", "startups"],
		["/changelog/", "changelog"],
		["/compare/", "comparisons"],
		["/careers/", "careers"],
		["/download/", "download for mac"],
	];
	var PAGE_NAMES = [
		"home",
		"thesis",
		"teams",
		"git",
		"harnesses",
		"compute",
		"governance",
		"automations",
		"pricing",
		"startups",
		"changelog",
		"compare",
		"careers",
		"download",
	];

	/* The platform pages, in reading order. The index shows each with its concept figure. */
	var PLATFORM = [
		{
			href: "/teams/",
			name: "Multiplayer",
			title: "Work in the open",
			text: "People and agents work in the same place, so one person's good workflow becomes the team's.",
			viz: "space",
		},
		{
			href: "/git/",
			name: "Knowledge",
			title: "Git under everything",
			text: "Your company's knowledge lives in Git, not in forty chat histories.",
			viz: "memory",
		},
		{
			href: "/harnesses/",
			name: "Inference",
			title: "Every harness, one workspace",
			text: "Run the harnesses you already use in one place, with the same files, tools and rules.",
			viz: "harnesses",
		},
		{
			href: "/compute/",
			name: "Compute",
			title: "The computer underneath",
			text: "Each agent works on its own VM: a real machine, awake when there is work and asleep when there is not.",
			viz: "computer",
		},
		{
			href: "/governance/",
			name: "Governance",
			title: "AI governance built in",
			text: "Give agents a whole computer, and keep the real world behind one gateway.",
			viz: "gateway",
		},
		{
			href: "/automations/",
			name: "Automations",
			title: "Always on",
			text: "Work continues when nobody is at a keyboard. Automations run agent sessions on a schedule.",
			viz: "schedule",
		},
	];
	var COMPANY = [
		["/", "Home"],
		["/thesis/", "Thesis"],
		["/pricing/", "Pricing"],
		["/startups/", "Startups"],
		["/changelog/", "Changelog"],
		["/compare/", "Compare"],
		["/careers/", "Careers"],
		["/download/", "Mac app"],
		["/llms.txt", "llms.txt"],
	];
	/* The order in which the arrow keys and the page turners walk the site. */
	var READING_ORDER = ["/"]
		.concat(
			PLATFORM.map(function (page) {
				return page.href;
			}),
		)
		.concat([
			"/pricing/",
			"/thesis/",
			"/changelog/",
			"/compare/",
			"/careers/",
			"/download/",
			"/startups/",
		]);
	var REQUEST_ACCESS = "/request-access/";
	var SIGN_IN = "https://app.leverage.computer/login";
	var still = window.matchMedia("(prefers-reduced-motion: reduce)");

	function two(n) {
		return n < 10 ? "0" + n : String(n);
	}

	/* ── client-side navigation ──────────────────────────
	   swap the page in place so the header, the index and the
	   command line (output, history, focus) survive a page change. */
	var navToken = 0;

	function canIntercept(href) {
		return (
			typeof href === "string" &&
			href.charAt(0) === "/" &&
			href.indexOf("//") !== 0 &&
			href.indexOf("/company") !== 0 &&
			href.indexOf(".") === -1 &&
			href.indexOf("#") === -1
		);
	}

	/* src scripts already executing in this realm — never re-run them
	   (script TAGS are removed on swap, but their JS stays loaded) */
	var loadedSrcs = {};
	document.querySelectorAll("script[src]").forEach(function (n) {
		loadedSrcs[n.src] = true;
	});

	function navigate(url, push) {
		var token = ++navToken;
		fetch(url)
			.then(function (r) {
				if (!r.ok) throw new Error("http " + r.status);
				return r.text();
			})
			.then(function (html) {
				if (token !== navToken) return;
				var doc = new DOMParser().parseFromString(html, "text/html");
				var scripts = [];
				var hash = url.indexOf("#") !== -1 ? url.slice(url.indexOf("#")) : "";

				function swap() {
					document.title = doc.title;

					/* page-specific styles live in <head><style> blocks */
					document.querySelectorAll("head style").forEach(function (n) {
						n.remove();
					});
					doc.querySelectorAll("head style").forEach(function (n) {
						document.head.appendChild(document.importNode(n, true));
					});

					/* swap body children, keeping the site chrome */
					Array.prototype.slice
						.call(document.body.children)
						.forEach(function (n) {
							if (!n.hasAttribute("data-keep")) n.remove();
						});
					Array.prototype.slice.call(doc.body.children).forEach(function (n) {
						if (n.tagName === "SCRIPT") {
							scripts.push(n);
							return;
						}
						document.body.insertBefore(document.importNode(n, true), footer);
					});

					/* URL must be current before page scripts run — e.g. apply
					   reads location.search for ?role= prefill */
					if (push) history.pushState({}, "", url);
					currentPath = location.pathname;
					closeIndex(false);
					markCurrent();
					if (!hash && !location.hash) window.scrollTo(0, 0);
				}

				var swapped =
					document.startViewTransition && !still.matches
						? document.startViewTransition(swap).updateCallbackDone
						: Promise.resolve().then(swap);

				return swapped.then(function () {
					/* load any src scripts this page needs that we've never run
					   (e.g. session.js when arriving from a page without it),
					   THEN run the inline scripts that depend on them */
					var pending = [];
					scripts.forEach(function (s) {
						if (!s.src || loadedSrcs[s.src]) return;
						loadedSrcs[s.src] = true;
						pending.push(
							new Promise(function (resolve) {
								var t = document.createElement("script");
								t.src = s.src;
								t.onload = resolve;
								t.onerror = resolve;
								document.body.insertBefore(t, footer);
							}),
						);
					});
					return Promise.all(pending).then(function () {
						if (token !== navToken) return;
						scripts.forEach(function (s) {
							if (s.src) return;
							try {
								new Function(s.textContent)();
							} catch (e) {
								/* a page script failing shouldn't kill navigation */
							}
						});
						if (hash || location.hash) scrollToHash(hash || location.hash);
						if (palette.classList.contains("open")) input.focus();
					});
				});
			})
			.catch(function (err) {
				if (typeof console !== "undefined" && console.error)
					console.error("lvg-navigate failed:", err);
				location.href = url; /* fall back to a real load */
			});
	}

	function scrollToHash(hash) {
		var id = decodeURIComponent(String(hash || "").replace(/^#/, ""));
		if (!id) return false;
		var el = document.getElementById(id);
		if (!el) return false;
		el.scrollIntoView();
		return true;
	}

	/* fragment navigations (#anchor clicks) also fire popstate — only
	   re-render when the actual path changed, else the router would
	   scroll-to-top right after the browser jumps to the anchor */
	var currentPath = location.pathname;
	window.addEventListener("popstate", function () {
		if (location.pathname === currentPath) {
			if (location.hash) scrollToHash(location.hash);
			return;
		}
		navigate(location.pathname + location.search + location.hash, false);
	});

	document.addEventListener("click", function (e) {
		if (
			e.defaultPrevented ||
			e.metaKey ||
			e.ctrlKey ||
			e.shiftKey ||
			e.altKey ||
			e.button !== 0
		)
			return;
		var a = e.target && e.target.closest ? e.target.closest("a") : null;
		if (!a || a.target || a.origin !== location.origin) return;
		var href = a.getAttribute("href");
		if (typeof href !== "string") return;

		/* in-page anchors: browsers often skip native scroll after pushState
		   swaps, so drive hash + scroll ourselves */
		if (href.charAt(0) === "#" && href.length > 1) {
			e.preventDefault();
			history.pushState({}, "", href);
			scrollToHash(href);
			return;
		}

		if (!canIntercept(href)) return;
		e.preventDefault();
		if (href === location.pathname) {
			closeIndex(false);
			window.scrollTo(0, 0);
			return;
		}
		navigate(href, true);
	});

	function setTheme(name) {
		try {
			document.documentElement.dataset.theme = name;
			localStorage.setItem("lvg-theme", name);
		} catch (e) {
			/* private mode — theme just won't persist */
		}
	}

	/* ── site header ─────────────────────────────────
	   The way around stays in view on every page. */

	var header = document.createElement("header");
	header.className = "site-header";
	header.setAttribute("data-keep", "");
	header.innerHTML =
		'<div class="site-header-in">' +
		'<a href="/" class="brand" aria-label="Leverage Computer home"><span class="lockup" aria-hidden="true"></span><span class="brand-name"><span>Leverage</span> <span>Computer</span></span></a>' +
		'<span class="crumb" aria-hidden="true"></span>' +
		'<nav class="site-nav" aria-label="Site">' +
		'<button type="button" class="index-toggle" aria-label="Open index" aria-expanded="false" aria-controls="site-index">' +
		'<span class="menu-icon" aria-hidden="true"></span><span>Index</span><kbd aria-hidden="true">M</kbd></button>' +
		'<a class="wide" href="/thesis/">Thesis</a>' +
		'<a class="wide" href="/pricing/">Pricing</a>' +
		'<a class="wide" href="/changelog/">Changelog</a>' +
		"</nav>" +
		'<a class="btn btn-quiet signin" href="' +
		SIGN_IN +
		'">Sign in</a>' +
		'<a class="btn" href="' +
		REQUEST_ACCESS +
		'">Request access <span class="arr">→</span></a>' +
		"</div>";
	document.body.insertBefore(header, document.body.firstChild);

	var crumb = header.querySelector(".crumb");
	var indexToggle = header.querySelector(".index-toggle");

	function onScroll() {
		document.documentElement.classList.toggle("scrolled", window.scrollY > 8);
	}
	window.addEventListener("scroll", onScroll, { passive: true });
	onScroll();

	/* ── site footer ─────────────────────────────────── */

	function linkList(items) {
		return (
			"<ul>" +
			items
				.map(function (item) {
					return '<li><a href="' + item[0] + '">' + item[1] + "</a></li>";
				})
				.join("") +
			"</ul>"
		);
	}

	var footer = document.createElement("footer");
	footer.className = "site-footer";
	footer.setAttribute("data-keep", "");
	footer.innerHTML =
		'<div class="site-footer-grid">' +
		'<div class="site-footer-brand">' +
		'<a href="/" class="brand" aria-label="Leverage Computer home"><span class="lockup" aria-hidden="true"></span><span class="brand-name"><span>Leverage</span> <span>Computer</span></span></a>' +
		"<p>The AI-native operating system for startups.</p>" +
		"</div>" +
		'<nav aria-label="Platform"><h2>Platform</h2>' +
		linkList(
			PLATFORM.map(function (page) {
				return [page.href, page.name];
			}),
		) +
		"</nav>" +
		'<nav aria-label="Company"><h2>Company</h2>' +
		linkList(COMPANY.slice(1, 7)) +
		"</nav>" +
		'<nav aria-label="Start"><h2>Start</h2>' +
		linkList([
			[REQUEST_ACCESS, "Request access"],
			[SIGN_IN, "Sign in"],
			["/download/", "Mac app"],
			["/llms.txt", "llms.txt"],
		]) +
		"</nav>" +
		"</div>" +
		'<div class="site-footer-base">' +
		"<span>Leverage Computer</span>" +
		'<span class="hint"><kbd>M</kbd> index · <kbd>←</kbd> <kbd>→</kbd> pages · <kbd>/</kbd> command line</span>' +
		"</div>";
	document.body.appendChild(footer);

	/* ── site index ──────────────────────────────────
	   One screen holds every page. Arrow keys move, and a real screen
	   shows where each platform page leads. */

	var siteIndex = document.createElement("div");
	siteIndex.id = "site-index";
	siteIndex.className = "site-index";
	siteIndex.setAttribute("data-keep", "");
	siteIndex.setAttribute("role", "dialog");
	siteIndex.setAttribute("aria-modal", "true");
	siteIndex.setAttribute("aria-label", "Site index");
	siteIndex.innerHTML =
		'<nav aria-label="Platform">' +
		'<p class="site-index-label">Platform</p>' +
		'<ul class="site-index-main">' +
		PLATFORM.map(function (page, i) {
			return (
				'<li style="--i:' +
				(i + 1) +
				'"><a href="' +
				page.href +
				'" data-i="' +
				i +
				'"><span class="n">' +
				two(i + 1) +
				'</span><span class="t">' +
				page.name +
				'</span><span class="d">' +
				page.title +
				"</span></a></li>"
			);
		}).join("") +
		"</ul>" +
		"</nav>" +
		'<div class="site-index-side">' +
		'<div class="site-index-preview" aria-hidden="true">' +
		'<div class="site-index-shot"></div>' +
		'<div><p class="site-index-title"></p><p class="site-index-text"></p></div>' +
		"</div>" +
		'<nav aria-label="Company">' +
		'<p class="site-index-label">Company</p>' +
		'<ul class="site-index-more">' +
		COMPANY.map(function (page, i) {
			return (
				'<li style="--i:' +
				(i + 8) +
				'"><a href="' +
				page[0] +
				'">' +
				page[1] +
				"</a></li>"
			);
		}).join("") +
		"</ul>" +
		"</nav>" +
		"</div>" +
		'<div class="site-index-foot">' +
		'<div class="site-index-keys" aria-hidden="true">' +
		"<span><kbd>↑</kbd><kbd>↓</kbd>move</span>" +
		"<span><kbd>↵</kbd>open</span>" +
		"<span><kbd>1</kbd>–<kbd>7</kbd>jump</span>" +
		"<span><kbd>←</kbd><kbd>→</kbd>turn pages, on any page</span>" +
		"<span><kbd>esc</kbd>close</span>" +
		"</div>" +
		'<a href="' +
		SIGN_IN +
		'">Sign in →</a>' +
		"</div>";
	document.body.appendChild(siteIndex);

	var indexMain = siteIndex.querySelector(".site-index-main");
	var indexLinks = Array.prototype.slice.call(indexMain.querySelectorAll("a"));
	var indexShot = siteIndex.querySelector(".site-index-shot");
	var indexTitle = siteIndex.querySelector(".site-index-title");
	var indexText = siteIndex.querySelector(".site-index-text");
	var indexImgs = [];
	var activeIndex = -1;

	function indexIsOpen() {
		return document.documentElement.classList.contains("index-open");
	}

	/* The concept figures load with the index, unless the page has them already. */
	function withVisuals(done) {
		if (window.LeverageVisuals) return done();
		var script = document.querySelector('script[src="/assets/visuals.js"]');
		if (!script) {
			script = document.createElement("script");
			script.src = "/assets/visuals.js";
			document.head.appendChild(script);
		}
		script.addEventListener("load", done);
	}

	/* A figure loads the first time its page takes focus. */
	function setActive(i) {
		if (i === activeIndex) return;
		activeIndex = i;
		var page = PLATFORM[i];
		indexLinks.forEach(function (a, n) {
			a.classList.toggle("active", n === i);
		});
		indexMain.classList.add("has-active");
		if (!indexImgs[i]) {
			var shown = document.createElement("div");
			shown.className = "viz-frame";
			indexShot.appendChild(shown);
			withVisuals(function () {
				window.LeverageVisuals.mount(shown, page.viz);
			});
			indexImgs[i] = shown;
		}
		indexImgs.forEach(function (img, n) {
			if (img) img.classList.toggle("show", n === i);
		});
		indexTitle.textContent = "Fig. " + two(i + 1) + " — " + page.name;
		indexText.textContent = page.text;
	}

	function platformIndexOf(pathname) {
		for (var i = 0; i < PLATFORM.length; i++) {
			if (PLATFORM[i].href === pathname) return i;
		}
		return -1;
	}

	function openIndex() {
		if (indexIsOpen()) return;
		closePalette();
		var here = platformIndexOf(location.pathname);
		setActive(here === -1 ? 0 : here);
		document.documentElement.classList.add("index-open");
		siteIndex.classList.add("is-open");
		indexToggle.setAttribute("aria-expanded", "true");
		indexToggle.setAttribute("aria-label", "Close index");
		indexLinks[activeIndex].focus({ preventScroll: true });
	}

	function closeIndex(returnFocus) {
		if (!indexIsOpen()) return;
		document.documentElement.classList.remove("index-open");
		siteIndex.classList.remove("is-open");
		indexToggle.setAttribute("aria-expanded", "false");
		indexToggle.setAttribute("aria-label", "Open index");
		if (returnFocus) indexToggle.focus();
	}

	indexToggle.addEventListener("click", function () {
		if (indexIsOpen()) closeIndex(true);
		else openIndex();
	});

	indexLinks.forEach(function (a, i) {
		a.addEventListener("pointerenter", function () {
			setActive(i);
		});
		a.addEventListener("focus", function () {
			setActive(i);
		});
	});

	siteIndex.addEventListener("keydown", function (e) {
		var items = Array.prototype.slice.call(siteIndex.querySelectorAll("a"));
		var at = items.indexOf(document.activeElement);
		if (e.key === "ArrowDown" || e.key === "ArrowUp") {
			e.preventDefault();
			var step = e.key === "ArrowDown" ? 1 : -1;
			items[(at + step + items.length) % items.length].focus();
			return;
		}
		if (e.key !== "Tab") return;
		/* Keep focus inside the open index. The toggle is the way out. */
		if (e.shiftKey && at === 0) {
			e.preventDefault();
			indexToggle.focus();
		} else if (!e.shiftKey && at === items.length - 1) {
			e.preventDefault();
			indexToggle.focus();
		}
	});

	indexToggle.addEventListener("keydown", function (e) {
		if (e.key !== "Tab" || !indexIsOpen()) return;
		e.preventDefault();
		var items = siteIndex.querySelectorAll("a");
		items[e.shiftKey ? items.length - 1 : 0].focus();
	});

	/* Mark the open page in the header, the index and the footer. */
	var CRUMBS = {
		"/thesis/": "Thesis",
		"/pricing/": "Pricing",
		"/startups/": "Startups",
		"/access/": "Startups",
		"/request-access/": "Request access",
		"/changelog/": "Changelog",
		"/compare/": "Compare",
		"/careers/": "Careers",
		"/download/": "Download",
	};

	function markCurrent() {
		var path = location.pathname;
		var section = "/" + path.split("/")[1] + "/";
		[header, footer, siteIndex].forEach(function (root) {
			root.querySelectorAll("a").forEach(function (a) {
				var href = a.getAttribute("href");
				if (href === path || (href !== "/" && href === section))
					a.setAttribute("aria-current", "page");
				else a.removeAttribute("aria-current");
			});
		});
		var i = platformIndexOf(path);
		crumb.textContent =
			i === -1 ? CRUMBS[section] || "" : two(i + 1) + " " + PLATFORM[i].name;
	}
	markCurrent();

	/* ── copy buttons ────────────────────────────────── */

	/* A [data-copy] button copies the text of the element it names. Without script, CSS hides it. */
	document.documentElement.classList.add("js");
	document.addEventListener("click", function (e) {
		var button =
			e.target && e.target.closest ? e.target.closest("[data-copy]") : null;
		var source =
			button && document.getElementById(button.getAttribute("data-copy"));
		if (!source) return;
		var label = button.getAttribute("data-label") || button.textContent;
		button.setAttribute("data-label", label);
		var say = function (word) {
			button.textContent =
				label === label.toLowerCase()
					? word
					: word.charAt(0).toUpperCase() + word.slice(1);
			setTimeout(function () {
				button.textContent = label;
			}, 1400);
		};
		var select = function () {
			var range = document.createRange();
			range.selectNodeContents(source);
			var sel = getSelection();
			sel.removeAllRanges();
			sel.addRange(range);
			say("selected");
		};
		try {
			navigator.clipboard.writeText(source.textContent).then(function () {
				say("copied");
			}, select);
		} catch (err) {
			select();
		}
	});

	/* ── command line ────────────────────────────────── */

	var palette = document.createElement("div");
	palette.className = "palette";
	palette.setAttribute("data-keep", "");
	palette.setAttribute("role", "dialog");
	palette.setAttribute("aria-label", "command line");
	palette.innerHTML =
		'<div class="palette-out" aria-live="polite"></div>' +
		'<div class="palette-line">' +
		'<span class="ps1">leverage &gt;</span>' +
		'<span class="input-wrap">' +
		'<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="command" />' +
		'<span class="ghost" aria-hidden="true"></span>' +
		"</span>" +
		'<span class="dismiss">tab to complete · esc to close</span>' +
		"</div>";
	document.body.appendChild(palette);

	var out = palette.querySelector(".palette-out");
	var input = palette.querySelector("input");
	var ghost = palette.querySelector(".ghost");
	var cmdHistory = []; /* NOT `history` — that would shadow window.history */
	var histIdx = -1;
	var matrixTimer = null;

	function openPalette() {
		palette.classList.add("open");
		input.focus();
	}

	function closePalette() {
		stopMatrix();
		palette.classList.remove("open");
		input.value = "";
		ghost.textContent = "";
		input.blur();
	}

	function print(html, cls) {
		var div = document.createElement("div");
		if (cls) div.className = cls;
		div.innerHTML = html;
		out.appendChild(div);
		out.scrollTop = out.scrollHeight;
	}

	function esc(s) {
		return s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
	}

	/* ── completion ──────────────────────────────────── */

	function candidatesFor(tokens) {
		if (tokens.length <= 1) return Object.keys(COMMANDS).sort();
		var cmd = tokens[0];
		if (cmd === "theme") return THEMES;
		if (cmd === "cd") return PAGE_NAMES;
		if (cmd === "cat")
			return PAGE_NAMES.concat([".secrets", "/dev/random", "memory"]);
		return [];
	}

	function completions() {
		var raw = input.value;
		var tokens = raw.split(/\s+/);
		var last = tokens[tokens.length - 1].toLowerCase();
		var cands = candidatesFor(tokens).filter(function (c) {
			return c.indexOf(last) === 0 && c !== last;
		});
		return { last: last, matches: cands, tokens: tokens };
	}

	function commonPrefix(list) {
		if (!list.length) return "";
		var p = list[0];
		for (var i = 1; i < list.length; i++) {
			while (list[i].indexOf(p) !== 0) p = p.slice(0, -1);
		}
		return p;
	}

	function updateGhost() {
		var c = completions();
		/* only suggest at the end of the line, on an unscrolled input */
		if (
			!input.value ||
			!c.matches.length ||
			input.selectionStart !== input.value.length ||
			input.scrollLeft > 0
		) {
			ghost.textContent = "";
			return;
		}
		/* remainder only, offset by the typed width — exact in monospace */
		ghost.textContent = c.matches[0].slice(c.last.length);
		ghost.style.left = input.value.length + "ch";
	}

	var lastTab = 0;
	function tabComplete() {
		var c = completions();
		if (!c.matches.length) return;
		var now = Date.now();
		var lcp = commonPrefix(c.matches);
		if (c.matches.length === 1) {
			c.tokens[c.tokens.length - 1] = c.matches[0];
			input.value = c.tokens.join(" ") + (c.tokens.length === 1 ? " " : "");
		} else if (lcp.length > c.last.length) {
			c.tokens[c.tokens.length - 1] = lcp;
			input.value = c.tokens.join(" ");
		} else if (now - lastTab < 600) {
			print('<span style="opacity:.7">' + c.matches.join("   ") + "</span>");
		}
		lastTab = now;
		updateGhost();
	}

	/* ── commands ────────────────────────────────────── */

	var CAT = {
		thesis:
			"01 / THE PROBLEM        ai speeds up individuals. companies are still teams.\n" +
			"02 / THE MISSING LAYER  no one place for how your company actually works.\n" +
			"03 / THE LEVERAGE       the computer your company runs on together.\n" +
			'→ full text: <a href="/thesis/">/thesis/</a>',
		changelog:
			"2026-07  TERMINAL · CALLS · FILES — CLI/TUI, calls, Office files,\n" +
			"         session map, sharing, connectors, attention notifications.\n" +
			"2026-06  LEVERAGE FOR MACOS — native desktop app, tabs, split panes,\n" +
			"         redesigned sessions, themes, auto-updates.\n" +
			'→ <a href="/changelog/">/changelog/</a>',
		careers:
			"[3] open roles: founding design engineer · founding infrastructure\n" +
			"engineer · founding engineer, generalist\n" +
			'→ <a href="/careers/">/careers/</a>',
		download:
			'leverage for mac. create your account in the app.\n→ <a href="/download/">/download/</a>',
		pricing:
			"$0.50 per agent hour. no seats, no subscription.\n" +
			"request access. pay only for what you use.\n" +
			'→ <a href="/pricing/">/pricing/</a>',
		home: 'a multiplayer computer for ai-native teams. → <a href="/">/</a>',
		".secrets":
			'<span class="err">cat: .secrets: governed — approval required</span>',
		memory:
			"organizational memory accumulates by default.\nnobody has to keep a wiki alive. it compounds.",
	};

	function stopMatrix() {
		if (matrixTimer) {
			clearInterval(matrixTimer);
			matrixTimer = null;
		}
	}

	var COMMANDS = {
		help: function () {
			print(
				"navigate:\n" +
					"  ls [-la]              list pages\n" +
					"  cd &lt;page&gt;             go to a page\n" +
					"  cat &lt;page&gt;            print a page summary\n" +
					"appearance:\n" +
					"  theme &lt;name&gt;          switch theme (tab-complete it)\n" +
					"  themes                list themes\n" +
					"misc:\n" +
					"  whoami · uptime · date · echo · history · banner · matrix · clear · exit\n" +
					"shortcuts: t thesis · d download · p pricing · c careers · l changelog · h home · tab completes",
			);
		},
		ls: function (arg) {
			var rows = PAGES.map(function (p) {
				return p[0].padEnd(14) + " " + p[1];
			});
			if (arg && arg.indexOf("a") !== -1) {
				rows = rows.concat([
					".secrets       (governed)",
					".leverage/     memory — compounding",
					"agents/        drwx------ 3 lev lev",
				]);
			}
			print(rows.join("\n"));
		},
		themes: function () {
			var cur = document.documentElement.dataset.theme || "light";
			print(
				THEMES.map(function (t) {
					return (t === cur ? "▣ " : "  ") + t;
				}).join("\n") +
					'\n<span style="opacity:.7">apply with: theme &lt;name&gt;</span>',
			);
		},
		theme: function (arg) {
			if (!arg) {
				COMMANDS.themes();
				return;
			}
			if (THEMES.indexOf(arg) !== -1) {
				setTheme(arg);
				print('<span class="ok">✓ theme → ' + arg + "</span>");
			} else {
				print(
					'<span class="err">✗ unknown theme: ' +
						esc(arg) +
						"</span> — try: themes",
				);
			}
		},
		cat: function (arg) {
			if (!arg) return void print("cat: what file? try: cat thesis");
			if (arg === "/dev/random") {
				var s = "";
				var chars = "▓▒░01</>#$%&*!?~^";
				for (var i = 0; i < 64; i++)
					s += chars[Math.floor(Math.random() * chars.length)];
				print('<span style="opacity:.6">' + s + "</span>");
				return;
			}
			var body = CAT[arg.replace(/\/$/, "").replace(/^\//, "")];
			if (body) print(body);
			else
				print('<span class="err">cat: ' + esc(arg) + ": no such file</span>");
		},
		cd: function (arg) {
			if (!arg) return void print("cd: where to? try: cd thesis");
			var target = null;
			PAGES.forEach(function (p) {
				if (
					p[0] === arg ||
					p[0] === "/" + arg + "/" ||
					p[1].indexOf(arg) !== -1
				)
					target = p[0];
			});
			if (arg === "home" || arg === "~" || arg === "/") target = "/";
			if (target) {
				if (target === location.pathname) {
					print("already here: " + target);
				} else {
					print("→ " + target);
					navigate(target, true);
				}
			} else {
				print('<span class="err">cd: no such page: ' + esc(arg) + "</span>");
			}
		},
		whoami: function () {
			print(
				'guest — no account on this computer yet.\ndownload for mac: <a href="/download/">/download/</a>',
			);
		},
		uptime: function () {
			print("always-on · agents run while you sleep · 0 days idle");
		},
		date: function () {
			print(new Date().toString());
		},
		echo: function (arg) {
			print(esc(arg || ""));
		},
		history: function () {
			print(
				cmdHistory
					.map(function (h, i) {
						return String(i + 1).padStart(4) + "  " + esc(h);
					})
					.join("\n") || "(empty)",
			);
		},
		banner: function () {
			/* the mark, rasterized from brand/mark-512.png into half-blocks */
			var mark = [
				"                 ▄▄▄▄▄    ",
				"    ▄██████▄   ▄███████▄  ",
				"  ▄██████████  █████████  ",
				"  ███████████  █████████  ",
				"  ████████████  ▀█████▀   ",
				"  ████████████▄           ",
				"  ███████████████▄▄▄▄▄    ",
				"  █████████████████████▄  ",
				"  ██████████████████████  ",
				"  ██████████████████████  ",
				"   ▀███████████████████▀  ",
				"     ▀███████████████▀▀   ",
				"         ▀▀               ",
			].join("\n");
			print(
				'<span style="display:inline-block;line-height:1.15;white-space:pre;color:var(--fg)">' +
					mark +
					'</span>\n<b>LEVERAGE COMPUTER</b>\n<span style="opacity:.7">the compounding layer for teams and agents.</span>',
			);
		},
		matrix: function () {
			stopMatrix();
			var pre = document.createElement("div");
			pre.style.whiteSpace = "pre";
			pre.style.opacity = "0.8";
			out.appendChild(pre);
			var chars = "ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘﾎﾃﾏｹﾒｴｶｷ0123456789<>/*";
			var t0 = Date.now();
			matrixTimer = setInterval(function () {
				var rows = [];
				for (var r = 0; r < 8; r++) {
					var line = "";
					for (var c = 0; c < 56; c++) {
						line +=
							Math.random() < 0.72
								? " "
								: chars[Math.floor(Math.random() * chars.length)];
					}
					rows.push(line);
				}
				pre.textContent = rows.join("\n");
				out.scrollTop = out.scrollHeight;
				if (Date.now() - t0 > 3800) {
					stopMatrix();
					pre.textContent = "";
					print(
						'wake up — the computer is multiplayer.\n→ <a href="/download/">download for mac</a>',
					);
				}
			}, 90);
		},
		sudo: function (arg) {
			if (/^cat\s+\.secrets$/.test((arg || "").trim())) {
				var t1 = "approval · read_secrets";
				var t2 = "✓ granted — curiosity is a good sign";
				var w = t2.length + 4;
				print(
					'<span style="white-space:pre">' +
						"┌─ " +
						t1 +
						" " +
						"─".repeat(w - t1.length - 5) +
						"┐\n" +
						'│ <span class="ok">' +
						t2 +
						"</span> │\n" +
						"└" +
						"─".repeat(w - 2) +
						"┘</span>\n" +
						".secrets\n" +
						"  token: <b>LEV-C0MP0UND</b>\n" +
						"  include it with your application — it tells us you looked.\n" +
						'  → <a href="/careers/apply/">/careers/apply/</a>',
				);
				return;
			}
			print(
				'<span class="err">sudo: permission denied</span> — you\'re not on this computer yet.\n→ <a href="/download/">download for mac</a>',
			);
		},
		rm: function (arg) {
			if (arg && arg.indexOf("-rf") !== -1) {
				print(
					'<span class="err">rm: blocked by the governed layer.</span>\ndestructive actions require approval. every run is auditable.',
				);
			} else {
				print("rm: nothing to remove here.");
			}
		},
		ssh: function () {
			print(
				'ssh: set up the mac app first, then connect from settings.\n→ <a href="/download/">download for mac</a>',
			);
		},
		clear: function () {
			stopMatrix();
			out.innerHTML = "";
		},
		exit: closePalette,
	};
	/* typing a bare page name just goes there */
	PAGE_NAMES.forEach(function (p) {
		COMMANDS[p] = function () {
			COMMANDS.cd(p);
		};
	});

	function run(raw) {
		var line = raw.trim();
		if (!line) return;
		cmdHistory.push(line);
		histIdx = cmdHistory.length;
		print('<span style="font-weight:700">leverage &gt;</span> ' + esc(line));
		var parts = line.split(/\s+/);
		var cmd = COMMANDS[parts[0].toLowerCase()];
		if (cmd) cmd(parts.slice(1).join(" "));
		else
			print(
				'<span class="err">leverage: ' +
					esc(parts[0]) +
					": command not found</span> — try <b>help</b> or hit tab",
			);
	}

	input.addEventListener("input", updateGhost);
	/* caret moves (arrows, clicks) can invalidate the suggestion position */
	input.addEventListener("keyup", updateGhost);
	input.addEventListener("click", updateGhost);

	input.addEventListener("keydown", function (e) {
		if (e.key === "Enter") {
			run(input.value);
			input.value = "";
			ghost.innerHTML = "";
		} else if (e.key === "Tab") {
			e.preventDefault();
			tabComplete();
		} else if (
			e.key === "ArrowRight" &&
			input.selectionStart === input.value.length
		) {
			var c = completions();
			if (c.matches.length) {
				e.preventDefault();
				c.tokens[c.tokens.length - 1] = c.matches[0];
				input.value = c.tokens.join(" ");
				updateGhost();
			}
		} else if (e.key === "Escape") {
			closePalette();
		} else if (e.key === "ArrowUp") {
			if (histIdx > 0) input.value = cmdHistory[--histIdx];
			updateGhost();
			e.preventDefault();
		} else if (e.key === "ArrowDown") {
			if (histIdx < cmdHistory.length - 1) input.value = cmdHistory[++histIdx];
			else input.value = "";
			updateGhost();
			e.preventDefault();
		}
		e.stopPropagation();
	});

	/* ── global keys ─────────────────────────────────── */

	document.addEventListener("keydown", function (e) {
		if (e.metaKey || e.ctrlKey || e.altKey) return;
		var tag = (document.activeElement && document.activeElement.tagName) || "";
		if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

		if (e.key === "Escape" && indexIsOpen()) {
			e.preventDefault();
			closeIndex(true);
			return;
		}
		if (e.key === "m" || e.key === "M") {
			e.preventDefault();
			if (indexIsOpen()) closeIndex(true);
			else openIndex();
			return;
		}
		/* A number opens that platform page while the index is open. */
		if (indexIsOpen() && /^[1-7]$/.test(e.key)) {
			e.preventDefault();
			var page = PLATFORM[Number(e.key) - 1].href;
			if (page === location.pathname) closeIndex(true);
			else navigate(page, true);
			return;
		}
		if (e.key === "/" || e.key === ":") {
			e.preventDefault();
			closeIndex(false);
			openPalette();
			return;
		}
		/* The arrow keys turn the pages, on every page of the site. */
		if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
			if (indexIsOpen() || palette.classList.contains("open")) return;
			var section = "/" + location.pathname.split("/")[1] + "/";
			var at = READING_ORDER.indexOf(section === "//" ? "/" : section);
			var turn = READING_ORDER[at + (e.key === "ArrowRight" ? 1 : -1)];
			if (at === -1 || !turn) return;
			e.preventDefault();
			navigate(turn, true);
			return;
		}
		var dest = ROUTES[e.key.toLowerCase()];
		if (dest && location.pathname !== dest) {
			e.preventDefault();
			navigate(dest, true);
		}
	});

	document.addEventListener("keydown", function (e) {
		if (e.key === "Escape" && palette.classList.contains("open"))
			closePalette();
	});

	/* ── cookie consent ──────────────────────────────── */
	// Visitors in the EU/EEA, the UK and Switzerland get data-cookie-consent="required"
	// from the Pages worker (or, failing that, from the time zone check in <head>).
	// Until they accept, the Monaco visitor tracker keeps its ID for the session only.
	// Everyone else is never asked.

	var CONSENT_KEY = "lvg-cookie-consent";

	function consentChoice() {
		try {
			return localStorage.getItem(CONSENT_KEY);
		} catch (err) {
			return null;
		}
	}

	function rememberConsent(choice) {
		try {
			localStorage.setItem(CONSENT_KEY, choice);
		} catch (err) {}
	}

	// The tracker loads async; until it does, window.Monaco is the loader's stub.
	function giveTrackerConsent(tries) {
		var radar = window.Monaco;
		if (radar && typeof radar.giveCookieConsent === "function") {
			radar.giveCookieConsent();
		} else if ((tries || 0) < 40) {
			setTimeout(function () {
				giveTrackerConsent((tries || 0) + 1);
			}, 250);
		}
	}

	if (
		document.documentElement.getAttribute("data-cookie-consent") ===
			"required" &&
		!consentChoice()
	) {
		var consent = document.createElement("section");
		consent.className = "cookie-consent";
		consent.setAttribute("data-keep", "");
		consent.setAttribute("role", "region");
		consent.setAttribute("aria-label", "Cookie consent");
		consent.innerHTML =
			'<p id="cookie-consent-text">We use a cookie to recognize returning visitors. ' +
			"Without it, we only count this visit.</p>" +
			'<div class="cookie-consent-actions">' +
			'<button type="button" class="btn btn-quiet" data-consent="declined">Decline</button>' +
			'<button type="button" class="btn" data-consent="accepted">Accept</button>' +
			"</div>";
		consent.addEventListener("click", function (e) {
			var button = e.target.closest("[data-consent]");
			if (!button) return;
			var choice = button.getAttribute("data-consent");
			rememberConsent(choice);
			if (choice === "accepted") giveTrackerConsent(0);
			var hadFocus = consent.contains(document.activeElement);
			consent.remove();
			if (hadFocus) {
				var main = document.querySelector("main");
				if (main) {
					main.setAttribute("tabindex", "-1");
					main.focus({ preventScroll: true });
				}
			}
		});
		document.body.appendChild(consent);
	}

	/* ── console easter egg ──────────────────────────── */

	if (typeof console !== "undefined" && console.log) {
		console.log(
			"%c■ LEVERAGE COMPUTER",
			"font-family:monospace;font-size:13px;font-weight:700;",
		);
		console.log(
			"%cthe missing layer between your team and your agents.\n" +
				"press / on the page for a real prompt. try: theme tokyo · cat thesis · matrix",
			"font-family:monospace;font-size:11px;color:#888;",
		);
	}
})();
