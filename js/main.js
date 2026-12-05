'use strict';

(function () {
    const SUPPORTED_LANGS = ['en', 'nl', 'fr'];
    const STORAGE_KEYS = {
        lang: 'resume-lang',
        theme: 'resume-theme'
    };

    let currentLang = 'en';
    let copyResetTimer = null;

    /** Safely read from localStorage (guards private-browsing/restricted modes). */
    function readStorage(key) {
        try {
            return window.localStorage.getItem(key);
        } catch (err) {
            return null;
        }
    }

    /** Safely write to localStorage. */
    function writeStorage(key, value) {
        try {
            window.localStorage.setItem(key, value);
        } catch (err) {
            // Storage unavailable; continue without persistence.
        }
    }

    /** Resolve initial language from ?lang=, localStorage, or browser locale. */
    function detectInitialLanguage() {
        const params = new URLSearchParams(window.location.search);
        const urlLang = (params.get('lang') || '').toLowerCase();
        if (SUPPORTED_LANGS.includes(urlLang)) {
            return urlLang;
        }

        const storedLang = (readStorage(STORAGE_KEYS.lang) || '').toLowerCase();
        if (SUPPORTED_LANGS.includes(storedLang)) {
            return storedLang;
        }

        const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
        return SUPPORTED_LANGS.includes(browserLang) ? browserLang : 'en';
    }

    /** Return translated string for the active language with English fallback. */
    function translate(key) {
        const dicts = window.RESUME_I18N || {};
        const active = dicts[currentLang] || dicts.en || {};
        const fallback = dicts.en || {};
        return active[key] || fallback[key] || '';
    }

    /** Apply translations to document metadata, text nodes, and ARIA attributes. */
    function applyLanguage(lang) {
        if (!SUPPORTED_LANGS.includes(lang) || !window.RESUME_I18N) {
            return;
        }

        currentLang = lang;
        document.documentElement.lang = lang;

        const titleText = translate('meta.title');
        if (titleText) {
            document.title = titleText;
        }

        const metaDesc = document.querySelector('meta[name="description"]');
        const descText = translate('meta.description');
        if (metaDesc && descText) {
            metaDesc.setAttribute('content', descText);
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const value = translate(el.dataset.i18n);
            if (value) {
                el.textContent = value;
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const value = translate(el.dataset.i18nAria);
            if (value) {
                el.setAttribute('aria-label', value);
            }
        });

        document.querySelectorAll('[data-i18n-title]').forEach((el) => {
            const value = translate(el.dataset.i18nTitle);
            if (value) {
                el.setAttribute('title', value);
            }
        });

        document.querySelectorAll('.lang-btn').forEach((btn) => {
            const isActive = btn.dataset.lang === lang;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        writeStorage(STORAGE_KEYS.lang, lang);
    }

    /** Wire EN | NL | FR switcher buttons. */
    function initLanguageSwitcher() {
        document.querySelectorAll('.lang-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                applyLanguage(btn.dataset.lang);
            });
        });

        applyLanguage(detectInitialLanguage());
    }

    /** Sync theme toggle button state with current data-theme attribute. */
    function syncThemeButton(toggleBtn) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        toggleBtn.setAttribute('aria-pressed', String(isDark));
    }

    /** Initialize Light/Dark theme toggle with localStorage persistence. */
    function initThemeToggle() {
        const toggleBtn = document.getElementById('themeToggle');
        if (!toggleBtn) {
            return;
        }

        syncThemeButton(toggleBtn);

        toggleBtn.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const nextTheme = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            writeStorage(STORAGE_KEYS.theme, nextTheme);
            syncThemeButton(toggleBtn);
        });
    }

    /** Initialize responsive mobile navigation drawer. */
    function initMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const drawer = document.getElementById('mobileDrawer');
        if (!menuToggle || !drawer) {
            return;
        }

        function setOpen(open) {
            menuToggle.setAttribute('aria-expanded', String(open));
            drawer.hidden = !open;
        }

        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            setOpen(!isOpen);
        });

        drawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !drawer.hidden) {
                setOpen(false);
                menuToggle.focus();
            }
        });
    }

    /** Highlight active navigation link based on currently visible section. */
    function initActiveNav() {
        const sections = document.querySelectorAll('main section[id]');
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) {
            return;
        }

        const setActiveLink = (sectionId) => {
            navLinks.forEach((link) => {
                const matches = link.getAttribute('href') === `#${sectionId}`;
                link.classList.toggle('is-active', matches);
            });
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
    }

    /** Gently reveal sections on scroll while respecting reduced-motion preferences. */
    function initRevealAnimations() {
        const elements = document.querySelectorAll('.reveal');
        if (!elements.length) {
            return;
        }

        const reducedMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reducedMotion || !('IntersectionObserver' in window)) {
            elements.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        document.documentElement.classList.add('js-ready');

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -40px 0px', threshold: 0.06 }
        );

        elements.forEach((el) => observer.observe(el));
    }

    /** Copy text to clipboard with execCommand fallback for non-HTTPS contexts. */
    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }

    /** Wire copy-email button and print/PDF action buttons. */
    function initActions() {
        document.querySelectorAll('[data-action="print"]').forEach((btn) => {
            btn.addEventListener('click', () => window.print());
        });

        const copyBtn = document.getElementById('copyEmailBtn');
        if (!copyBtn) {
            return;
        }

        const labelSpan = copyBtn.querySelector('[data-i18n]');
        copyBtn.addEventListener('click', async () => {
            const value = copyBtn.dataset.copy;
            if (!value) {
                return;
            }

            try {
                await copyText(value);
                copyBtn.classList.add('is-copied');
                if (labelSpan) {
                    labelSpan.textContent = translate('ui.copied') || 'Copied!';
                }

                window.clearTimeout(copyResetTimer);
                copyResetTimer = window.setTimeout(() => {
                    copyBtn.classList.remove('is-copied');
                    if (labelSpan) {
                        labelSpan.textContent = translate('ui.copyEmail') || 'Copy email';
                    }
                }, 2000);
            } catch (err) {
                // Ignore clipboard denial silently.
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initThemeToggle();
        initLanguageSwitcher();
        initMobileMenu();
        initActiveNav();
        initRevealAnimations();
        initActions();
    });
})();
