(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const STORAGE_KEY = 'naturaglow_cart_v1';
    const MAX_QTY = 99;

    const config = window.NATURAGLOW_CONFIG;

    /* ====================================
       ICONOS SVG (solo para contenido dinámico)
       ==================================== */
    const ICONS = {
        shield: [['path', { d: 'M12 2l-7 3v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-7-3z' }]],
        droplet: [['path', { d: 'M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z' }]],
        star: [['path', { d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' }]],
        'shield-check': [['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }]],
        heart: [['path', { d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' }]],
        refresh: [
            ['path', { d: 'M23 4v6h-6' }],
            ['path', { d: 'M20.49 15a9 9 0 1 1-2.12-9.36L23 10' }]
        ],
        truck: [
            ['rect', { x: 1, y: 3, width: 15, height: 13 }],
            ['polygon', { points: '16 8 20 8 23 11 23 16 16 16 16 8' }],
            ['circle', { cx: 5.5, cy: 18.5, r: 2.5 }],
            ['circle', { cx: 18.5, cy: 18.5, r: 2.5 }]
        ],
        gift: [
            ['polyline', { points: '20 12 20 22 4 22 4 12' }],
            ['rect', { x: 2, y: 7, width: 20, height: 5 }],
            ['line', { x1: 12, y1: 22, x2: 12, y2: 7 }],
            ['path', { d: 'M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z' }],
            ['path', { d: 'M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z' }]
        ],
        clock: [
            ['circle', { cx: 12, cy: 12, r: 10 }],
            ['polyline', { points: '12 6 12 12 16 14' }]
        ],
        instagram: [
            ['rect', { x: 2, y: 2, width: 20, height: 20, rx: 5, ry: 5 }],
            ['path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }],
            ['line', { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 }]
        ],
        facebook: [['path', { d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' }]],
        twitter: [['path', { d: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' }]],
        trash: [
            ['polyline', { points: '3 6 5 6 21 6' }],
            ['path', { d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' }]
        ]
    };

    /* ====================================
       UTILIDADES
       ==================================== */
    function byId(id) {
        return document.getElementById(id);
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function setSvgAttrs(node, attrs) {
        Object.keys(attrs).forEach((key) => node.setAttribute(key, attrs[key]));
    }

    function createIcon(name, size) {
        const spec = ICONS[name] || ICONS.star;
        const svg = document.createElementNS(SVG_NS, 'svg');
        setSvgAttrs(svg, {
            width: size || 24,
            height: size || 24,
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-width': 2,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            'aria-hidden': 'true',
            focusable: 'false'
        });
        spec.forEach((entry) => {
            const child = document.createElementNS(SVG_NS, entry[0]);
            setSvgAttrs(child, entry[1]);
            svg.appendChild(child);
        });
        return svg;
    }

    function formatPrice(value) {
        const currency = config.currency || {};
        const amount = Number(value) || 0;
        try {
            return new Intl.NumberFormat(currency.locale || 'es-ES', {
                style: 'currency',
                currency: currency.code || 'EUR'
            }).format(amount);
        } catch (error) {
            return amount.toFixed(2) + ' ' + (currency.code || '');
        }
    }

    function getWhatsAppNumber() {
        return String((config.whatsapp && config.whatsapp.number) || '').replace(/\D/g, '');
    }

    function buildWhatsAppUrl(message) {
        return 'https://wa.me/' + getWhatsAppNumber() + '?text=' + encodeURIComponent(message || '');
    }

    function openWhatsApp(message) {
        if (!getWhatsAppNumber()) {
            openWhatsApp.lastError = true;
            return false;
        }
        openWhatsApp.lastError = false;
        window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
        return true;
    }

    /* ====================================
       TEMA, MARCA Y CONTENIDO COMÚN
       ==================================== */
    function applyTheme() {
        const theme = config.theme || {};
        const variables = {
            primary: '--color-primary',
            primaryHover: '--color-primary-hover',
            secondary: '--color-secondary',
            secondaryHover: '--color-secondary-hover',
            accent: '--color-accent',
            background: '--color-background',
            textDark: '--color-text-dark',
            textMuted: '--color-text-muted',
            footerBackground: '--color-footer-bg'
        };
        Object.keys(variables).forEach((key) => {
            if (theme[key]) document.documentElement.style.setProperty(variables[key], theme[key]);
        });
    }

    function applyBrand() {
        const brand = config.brand || {};
        const name = brand.name || 'NaturaGlow';

        if (document.body.dataset.pageTitle) {
            document.title = name + ' - ' + document.body.dataset.pageTitle;
        }

        document.querySelectorAll('.logo').forEach((link) => {
            link.setAttribute('aria-label', name + ', ir al inicio');
        });
        document.querySelectorAll('.logo-text').forEach((node) => {
            node.textContent = name;
        });
        document.querySelectorAll('[data-brand-name]').forEach((node) => {
            node.textContent = name;
        });
        document.querySelectorAll('[data-brand-description]').forEach((node) => {
            if (brand.description) node.textContent = brand.description;
        });

        const logoImage = brand.logo && brand.logo.image;
        const initial = (brand.logo && brand.logo.initial) || name.charAt(0).toUpperCase();
        document.querySelectorAll('.logo-circle').forEach((circle) => {
            circle.textContent = '';
            if (logoImage) {
                const img = document.createElement('img');
                img.src = logoImage;
                img.alt = '';
                img.className = 'logo-image';
                circle.appendChild(img);
            } else {
                const span = document.createElement('span');
                span.textContent = initial;
                circle.appendChild(span);
            }
        });

        const descriptionMeta = document.querySelector('meta[name="description"]');
        if (descriptionMeta && byId('productsGrid')) {
            descriptionMeta.setAttribute('content', name + ' · ' + (brand.description || ''));
        }
    }

    function applyStaticContent() {
        const images = config.images || {};
        const heroImage = byId('heroImage');
        if (heroImage) {
            if (images.hero) heroImage.src = images.hero;
            if (images.heroAlt) heroImage.alt = images.heroAlt;
        }

        const heroBadge = byId('heroBadgeText');
        if (heroBadge && config.hero && config.hero.badge) {
            heroBadge.textContent = config.hero.badge;
        }

        const contact = config.contact || {};

        const emailLink = byId('contactEmail');
        if (emailLink && contact.email) {
            emailLink.textContent = contact.email;
            emailLink.href = 'mailto:' + contact.email;
        }

        const phoneLink = byId('contactPhone');
        if (phoneLink && contact.phone) {
            phoneLink.textContent = contact.phone;
            phoneLink.href = 'tel:' + String(contact.phone).replace(/[^\d+]/g, '');
        }

        const addressEl = byId('contactAddress');
        if (addressEl && contact.address) {
            addressEl.textContent = contact.address;
        }

        document.querySelectorAll('[data-contact-email]').forEach((node) => {
            if (contact.email) node.textContent = contact.email;
        });
        document.querySelectorAll('[data-contact-phone]').forEach((node) => {
            if (contact.phone) node.textContent = contact.phone;
        });
        document.querySelectorAll('[data-contact-address]').forEach((node) => {
            if (contact.address) node.textContent = contact.address;
        });

        const contactBtn = byId('contactWhatsappBtn');
        if (contactBtn) {
            const message = (config.whatsapp && config.whatsapp.contactMessage) || '';
            if (getWhatsAppNumber()) {
                contactBtn.href = buildWhatsAppUrl(message);
            } else if (contact.email) {
                contactBtn.href = 'mailto:' + contact.email;
                contactBtn.target = '_self';
            } else {
                contactBtn.hidden = true;
            }
        }
    }

    function setupDemoNotice() {
        const notice = byId('demoNotice');
        if (!notice) return;
        const demo = config.demoNotice || {};
        const text = byId('demoNoticeText');
        if (demo.enabled) {
            if (text) text.textContent = demo.text || '';
            notice.hidden = false;
        } else {
            notice.hidden = true;
        }
    }

    function updateYear() {
        const year = String(new Date().getFullYear());
        document.querySelectorAll('#currentYear, [data-current-year]').forEach((node) => {
            node.textContent = year;
        });
    }

    /* ====================================
       MENÚ MÓVIL
       ==================================== */
    function setupMobileMenu() {
        const button = byId('mobileMenuBtn');
        const menu = byId('mobileMenu');
        if (!button || !menu) return;

        const menuIcon = button.querySelector('.menu-icon');
        const closeIcon = button.querySelector('.close-icon');
        const links = menu.querySelectorAll('a');

        function setOpen(open, restoreFocus) {
            menu.classList.toggle('active', open);
            button.setAttribute('aria-expanded', String(open));
            button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            if (menuIcon) menuIcon.style.display = open ? 'none' : 'block';
            if (closeIcon) closeIcon.style.display = open ? 'block' : 'none';
            if (!open && restoreFocus) button.focus();
        }

        button.addEventListener('click', () => {
            setOpen(!menu.classList.contains('active'));
        });

        links.forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menu.classList.contains('active')) {
                setOpen(false, true);
            }
        });

        document.addEventListener('click', (event) => {
            if (!menu.classList.contains('active')) return;
            if (menu.contains(event.target) || button.contains(event.target)) return;
            setOpen(false);
        });

        const desktopQuery = window.matchMedia('(min-width: 768px)');
        const closeOnDesktop = (event) => {
            if (event.matches) setOpen(false);
        };
        if (typeof desktopQuery.addEventListener === 'function') {
            desktopQuery.addEventListener('change', closeOnDesktop);
        } else if (typeof desktopQuery.addListener === 'function') {
            desktopQuery.addListener(closeOnDesktop);
        }
    }

    /* ====================================
       FORMULARIO DE SUSCRIPCIÓN
       Solo valida en el navegador. No envía ni guarda datos.
       ==================================== */
    function setupNewsletter() {
        const form = byId('newsletterForm');
        if (!form) return;

        const email = byId('newsletterEmail');
        const status = byId('newsletterStatus');

        function setStatus(message, isError) {
            if (!status) return;
            status.textContent = message;
            status.classList.toggle('is-error', Boolean(isError));
        }

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const value = email.value.trim();
            email.value = value;

            if (!value) {
                email.setAttribute('aria-invalid', 'true');
                setStatus('Introduce tu correo electrónico.', true);
                email.focus();
                return;
            }

            if (!email.validity.valid) {
                email.setAttribute('aria-invalid', 'true');
                setStatus('Introduce un correo electrónico válido (por ejemplo, nombre@dominio.com).', true);
                email.focus();
                return;
            }

            email.setAttribute('aria-invalid', 'false');
            setStatus('El formulario de suscripción todavía no está conectado a ningún servicio, así que tu correo no se ha guardado. Consulta el README para conectarlo.', false);
            form.reset();
        });

        email.addEventListener('input', () => {
            if (email.getAttribute('aria-invalid') === 'true') {
                email.removeAttribute('aria-invalid');
                setStatus('', false);
            }
        });
    }

    /* ====================================
       EFECTOS, ANIMACIONES Y SCROLL
       ==================================== */
    let revealObserver = null;
    let counterObserver = null;

    function prefersReducedMotion() {
        return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function observeReveals(root) {
        if (!root) return;
        const nodes = Array.from(root.querySelectorAll('.reveal:not(.is-visible)'));
        if (root.classList && root.classList.contains('reveal') && !root.classList.contains('is-visible')) {
            nodes.unshift(root);
        }
        if (!nodes.length) return;
        if (!revealObserver) {
            nodes.forEach((node) => node.classList.add('is-visible'));
            return;
        }
        nodes.forEach((node) => revealObserver.observe(node));
    }

    function animateCounter(node) {
        if (!node || node.dataset.counterDone === '1') return;
        node.dataset.counterDone = '1';
        const original = (node.dataset.statValue || node.textContent || '').trim();
        node.dataset.statValue = original;
        const match = original.match(/(\d[\d.,]*)/);
        if (!match) return;
        const numeric = match[1];
        const target = parseFloat(numeric.replace(/\./g, '').replace(',', '.'));
        if (!isFinite(target)) return;
        const separator = numeric.includes(',') ? ',' : '.';
        const decimals = numeric.includes(separator) ? numeric.split(separator)[1].length : 0;
        if (prefersReducedMotion() || target <= 0) return; /* se deja el valor final */

        const prefix = original.slice(0, match.index);
        const suffix = original.slice(match.index + numeric.length);
        const duration = 1300;
        const start = performance.now();

        function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target * eased;
            let formatted;
            if (decimals > 0) {
                formatted = value.toFixed(decimals).replace('.', separator);
            } else {
                formatted = String(Math.round(value));
            }
            node.textContent = prefix + formatted + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(frame);
            } else {
                node.textContent = original;
            }
        }
        window.requestAnimationFrame(frame);
    }

    function setupCounterObserver() {
        const nodes = Array.from(document.querySelectorAll('.stat-number'));
        if (!nodes.length) return;
        nodes.forEach((node) => {
            node.dataset.statValue = (node.textContent || '').trim();
        });
        if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

        counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        nodes.forEach((node) => counterObserver.observe(node));
    }

    function setupEffects() {
        /* Revelado al hacer scroll */
        if (!prefersReducedMotion() && 'IntersectionObserver' in window) {
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
        }

        const revealSelectors = [
            '.section-header',
            '.tabs',
            '.products-grid',
            '.benefits-grid',
            '.testimonials-container',
            '.stats-grid',
            '.cta-content',
            '.newsletter-content',
            '.footer-column',
            '.footer-contact'
        ];
        revealSelectors.forEach((selector) => {
            document.querySelectorAll(selector).forEach((node, index) => {
                if (node.closest('[hidden]')) return;
                node.classList.add('reveal');
                node.style.setProperty('--reveal-delay', String(Math.min(index, 4) * 70) + 'ms');
            });
        });
        observeReveals(document);

        /* Barra de progreso, navbar con fondo y botón volver arriba */
        const navbar = byId('navbar');
        const progress = byId('scrollProgress');
        const backToTop = byId('backToTop');
        let ticking = false;

        function updateScrollEffects() {
            ticking = false;
            const doc = document.documentElement;
            const top = window.pageYOffset || doc.scrollTop || 0;
            const max = Math.max(1, doc.scrollHeight - window.innerHeight);
            const ratio = Math.max(0, Math.min(1, top / max));

            if (navbar) navbar.classList.toggle('scrolled', top > 20);
            if (progress) progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
            if (backToTop) backToTop.hidden = top < 500;
        }

        function onScroll() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(updateScrollEffects);
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        updateScrollEffects();

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
                const home = document.querySelector('.logo');
                if (home) home.focus({ preventScroll: true });
            });
        }

        /* Enlace activo del menú según la sección visible */
        if ('IntersectionObserver' in window) {
            const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
            const sections = navLinks
                .map((link) => {
                    const href = link.getAttribute('href') || '';
                    return href.charAt(0) === '#' ? byId(href.slice(1)) : null;
                })
                .filter(Boolean);
            if (sections.length) {
                const setActive = (id) => {
                    navLinks.forEach((link) => {
                        const active = link.getAttribute('href') === '#' + id;
                        link.classList.toggle('active', active);
                        if (active) link.setAttribute('aria-current', 'location');
                        else link.removeAttribute('aria-current');
                    });
                };
                const spy = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) setActive(entry.target.id);
                    });
                }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
                sections.forEach((section) => spy.observe(section));
            }
        }
    }

    /* ====================================
       TIENDA (solo en index.html)
       ==================================== */
    function initShop() {
        const categories = Array.isArray(config.categories) ? config.categories : [];
        const categoryLabels = new Map(categories.map((category) => [String(category.id), category.label]));

        const products = (Array.isArray(config.products) ? config.products : []).map((product) => ({
            id: String(product.id),
            name: String(product.name || ''),
            category: String(product.category || ''),
            price: Number(product.price) || 0,
            image: product.image || '',
            alt: product.alt || String(product.name || '')
        }));
        const productById = new Map(products.map((product) => [product.id, product]));

        let activeCategory = 'all';
        let toastTimer = null;

        const toast = byId('toast');
        const toastMessage = byId('toastMessage');

        function showToast(message) {
            if (!toast || !toastMessage) return;
            toast.classList.add('show');
            toastMessage.textContent = message;
            if (toastTimer) window.clearTimeout(toastTimer);
            toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
        }

        /* ---------- Bloque de portada ---------- */
        const heroStats = byId('heroStats');
        if (heroStats) {
            heroStats.textContent = '';
            ((config.hero && config.hero.stats) || []).forEach((stat) => {
                const item = el('div', 'stat');
                item.appendChild(el('div', 'stat-number', stat.value));
                item.appendChild(el('div', 'stat-label', stat.label));
                heroStats.appendChild(item);
            });
        }

        /* ---------- Beneficios ---------- */
        const benefitsGrid = byId('benefitsGrid');
        if (benefitsGrid) {
            benefitsGrid.textContent = '';
            (config.benefits || []).forEach((benefit) => {
                const card = el('div', 'benefit-card');
                const iconWrap = el('div', 'benefit-icon');
                iconWrap.appendChild(createIcon(benefit.icon, 28));
                card.appendChild(iconWrap);
                card.appendChild(el('h3', 'benefit-title', benefit.title));
                card.appendChild(el('p', 'benefit-desc', benefit.description));
                benefitsGrid.appendChild(card);
            });
        }

        /* ---------- Envíos, regalo y garantía ---------- */
        const shippingWrap = byId('envios');
        if (shippingWrap) {
            shippingWrap.textContent = '';
            (config.shippingFeatures || []).forEach((feature) => {
                const item = el('div', 'cta-feature');
                item.appendChild(createIcon(feature.icon, 40));
                item.appendChild(el('h4', '', feature.title));
                item.appendChild(el('p', '', feature.description));
                shippingWrap.appendChild(item);
            });
        }

        /* ---------- Cifras de testimonios ---------- */
        const statsGrid = byId('statsGrid');
        if (statsGrid) {
            statsGrid.textContent = '';
            (config.stats || []).forEach((stat) => {
                const item = el('div', 'stat-item');
                item.appendChild(el('div', 'stat-number', stat.value));
                item.appendChild(el('div', 'stat-label', stat.label));
                statsGrid.appendChild(item);
            });
            statsGrid.hidden = !(config.stats && config.stats.length);
        }

        /* ---------- Redes sociales ---------- */
        const socialWrap = byId('socialLinks');
        if (socialWrap) {
            socialWrap.textContent = '';
            (config.social || []).forEach((social) => {
                if (!social || !/^https?:\/\//i.test(String(social.url || ''))) return;
                const link = document.createElement('a');
                link.className = 'social-btn';
                link.href = social.url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.setAttribute('aria-label', social.label || 'Red social');
                link.appendChild(createIcon(social.icon, 20));
                socialWrap.appendChild(link);
            });
            socialWrap.hidden = socialWrap.children.length === 0;
        }

        /* ---------- Categorías: pestañas y pie ---------- */
        const tabsWrap = byId('categoryTabs');
        const footerWrap = byId('footerCategories');

        function syncCategoryUI() {
            if (tabsWrap) {
                tabsWrap.querySelectorAll('.tab').forEach((tab) => {
                    const active = tab.dataset.category === activeCategory;
                    tab.classList.toggle('active', active);
                    tab.setAttribute('aria-pressed', String(active));
                });
            }
            if (footerWrap) {
                footerWrap.querySelectorAll('.footer-category-link').forEach((link) => {
                    if (link.dataset.category === activeCategory) {
                        link.setAttribute('aria-current', 'true');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            }
        }

        function buildCategoryTabs() {
            if (!tabsWrap) return;
            tabsWrap.textContent = '';
            const items = [{ id: 'all', label: 'Todos' }].concat(categories.map((category) => ({
                id: String(category.id),
                label: category.label
            })));
            items.forEach((category) => {
                const tab = el('button', 'tab', category.label);
                tab.type = 'button';
                tab.dataset.category = category.id;
                tab.setAttribute('aria-pressed', 'false');
                tab.addEventListener('click', () => {
                    activeCategory = category.id;
                    syncCategoryUI();
                    renderProducts();
                });
                tabsWrap.appendChild(tab);
            });
        }

        function buildFooterCategories() {
            if (!footerWrap) return;
            footerWrap.textContent = '';
            const items = [{ id: 'all', label: 'Todos los productos' }].concat(categories.map((category) => ({
                id: String(category.id),
                label: category.label
            })));
            items.forEach((category) => {
                const li = document.createElement('li');
                const link = el('a', 'footer-category-link', category.label);
                link.href = '#productos';
                link.dataset.category = category.id;
                link.addEventListener('click', () => {
                    activeCategory = category.id;
                    syncCategoryUI();
                    renderProducts();
                });
                li.appendChild(link);
                footerWrap.appendChild(li);
            });
        }

        /* ---------- Productos ---------- */
        const productsGrid = byId('productsGrid');

        function renderProducts() {
            if (!productsGrid) return;
            productsGrid.textContent = '';
            const filtered = activeCategory === 'all'
                ? products
                : products.filter((product) => product.category === activeCategory);

            if (filtered.length === 0) {
                productsGrid.appendChild(el('p', 'products-empty', 'No hay productos en esta categoría.'));
                return;
            }

            filtered.forEach((product, index) => {
                const card = el('article', 'product-card reveal');
                card.dataset.category = product.category;
                card.style.setProperty('--reveal-delay', String(Math.min(index, 7) * 55) + 'ms');

                const imageContainer = el('div', 'product-image-container');
                const img = document.createElement('img');
                img.className = 'product-image';
                img.src = product.image;
                img.alt = product.alt;
                img.loading = 'lazy';
                img.decoding = 'async';
                imageContainer.appendChild(img);
                card.appendChild(imageContainer);

                const info = el('div', 'product-info');
                const textBlock = el('div', '');
                textBlock.appendChild(el('p', 'product-category', categoryLabels.get(product.category) || product.category));
                textBlock.appendChild(el('h3', 'product-name', product.name));
                textBlock.appendChild(el('p', 'product-price', formatPrice(product.price)));
                info.appendChild(textBlock);

                const button = el('button', 'add-to-cart-btn', 'Añadir al carrito');
                button.type = 'button';
                button.dataset.productId = product.id;
                button.setAttribute('aria-label', 'Añadir ' + product.name + ' al carrito');
                info.appendChild(button);

                card.appendChild(info);
                productsGrid.appendChild(card);
            });

            observeReveals(productsGrid);
        }

        if (productsGrid) {
            productsGrid.addEventListener('click', (event) => {
                const button = event.target.closest('.add-to-cart-btn');
                if (!button) return;
                addToCart(button.dataset.productId);
            });
        }

        /* ---------- Testimonios ---------- */
        const wrapper = byId('testimonialsWrapper');
        const nav = byId('testimonialsNav');
        const prevButton = byId('prevTestimonial');
        const nextButton = byId('nextTestimonial');
        const dotsWrap = byId('testimonialsDots');
        const testimonials = Array.isArray(config.testimonials) ? config.testimonials : [];
        const desktopQuery = window.matchMedia('(min-width: 768px)');
        let currentIndex = 0;

        function updateCarousel() {
            if (!wrapper || !nav || !testimonials.length) return;
            const dots = dotsWrap ? dotsWrap.querySelectorAll('.dot') : [];
            const isDesktop = desktopQuery.matches;

            if (isDesktop) {
                wrapper.style.transform = '';
                nav.hidden = true;
            } else {
                nav.hidden = false;
                currentIndex = Math.max(0, Math.min(currentIndex, testimonials.length - 1));
                const slideWidth = wrapper.clientWidth + 32; /* ancho de tarjeta + gap de 2rem */
                wrapper.style.transform = 'translateX(-' + (currentIndex * slideWidth) + 'px)';
                if (prevButton) prevButton.disabled = currentIndex === 0;
                if (nextButton) nextButton.disabled = currentIndex === testimonials.length - 1;
            }

            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
                if (index === currentIndex) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });
        }

        function renderTestimonials() {
            if (!wrapper) return;
            wrapper.textContent = '';
            if (dotsWrap) dotsWrap.textContent = '';

            const container = wrapper.closest('.testimonials-container');
            const avatarSrc = (config.images && config.images.avatar) || 'images/avatar.svg';

            if (!testimonials.length) {
                if (container) container.hidden = true;
                return;
            }

            testimonials.forEach((testimonial, index) => {
                const card = el('article', 'testimonial-card');

                const avatar = el('div', 'testimonial-avatar');
                const img = document.createElement('img');
                img.src = avatarSrc;
                img.alt = '';
                img.width = 80;
                img.height = 80;
                img.loading = 'lazy';
                avatar.appendChild(img);
                card.appendChild(avatar);

                const rating = Math.max(1, Math.min(5, Math.round(Number(testimonial.rating) || 5)));
                const stars = el('div', 'testimonial-stars', '★'.repeat(rating));
                stars.setAttribute('role', 'img');
                stars.setAttribute('aria-label', rating + ' de 5 estrellas');
                card.appendChild(stars);

                const quote = document.createElement('blockquote');
                quote.className = 'testimonial-text';
                quote.textContent = '“' + (testimonial.quote || '') + '”';
                card.appendChild(quote);

                const author = el('div', 'testimonial-author');
                author.appendChild(el('p', 'testimonial-name', testimonial.name || ''));
                if (testimonial.role) author.appendChild(el('p', 'testimonial-role', testimonial.role));
                if (testimonial.product) author.appendChild(el('p', 'testimonial-product', testimonial.product));
                card.appendChild(author);

                wrapper.appendChild(card);

                if (dotsWrap) {
                    const dot = el('button', 'dot', '');
                    dot.type = 'button';
                    dot.setAttribute('aria-label', 'Ver testimonio ' + (index + 1) + ' de ' + testimonials.length);
                    dot.addEventListener('click', () => {
                        currentIndex = index;
                        updateCarousel();
                    });
                    dotsWrap.appendChild(dot);
                }
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex -= 1;
                    updateCarousel();
                }
            });
        }
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                if (currentIndex < testimonials.length - 1) {
                    currentIndex += 1;
                    updateCarousel();
                }
            });
        }
        const onBreakpointChange = () => {
            currentIndex = 0;
            updateCarousel();
        };
        if (typeof desktopQuery.addEventListener === 'function') {
            desktopQuery.addEventListener('change', onBreakpointChange);
        } else if (typeof desktopQuery.addListener === 'function') {
            desktopQuery.addListener(onBreakpointChange);
        }
        window.addEventListener('resize', updateCarousel);

        /* ---------- Carrito ---------- */
        const cartBtn = byId('cartBtn');
        const cartBadge = byId('cartBadge');
        const cartDrawer = byId('cartDrawer');
        const cartOverlay = byId('cartOverlay');
        const cartCloseBtn = byId('cartCloseBtn');
        const cartItemsEl = byId('cartItems');
        const cartEmpty = byId('cartEmpty');
        const cartTotalEl = byId('cartTotal');
        const whatsappOrderBtn = byId('whatsappOrderBtn');
        const cartClearBtn = byId('cartClearBtn');

        const cart = new Map();
        let lastFocusBeforeCart = null;

        function loadCart() {
            try {
                const raw = window.localStorage.getItem(STORAGE_KEY);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                if (!Array.isArray(parsed)) return;
                parsed.forEach((item) => {
                    if (!item) return;
                    const id = String(item.id);
                    const qty = Math.floor(Number(item.qty));
                    if (productById.has(id) && qty >= 1) {
                        cart.set(id, Math.min(qty, MAX_QTY));
                    }
                });
            } catch (error) {
                cart.clear();
            }
        }

        function saveCart() {
            try {
                const data = [];
                cart.forEach((qty, id) => data.push({ id: id, qty: qty }));
                window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            } catch (error) {
                /* Si el almacenamiento no está disponible, el carrito sigue funcionando en memoria. */
            }
        }

        function getCartCount() {
            let count = 0;
            cart.forEach((qty) => { count += qty; });
            return count;
        }

        function getCartTotal() {
            let total = 0;
            cart.forEach((qty, id) => {
                const product = productById.get(id);
                if (product) total += product.price * qty;
            });
            return total;
        }

        function changeQty(id, nextQty) {
            if (!productById.has(id)) return;
            const clamped = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(nextQty)) || 1));
            cart.set(id, clamped);
            saveCart();
            updateCartUI();
        }

        function addToCart(id) {
            const product = productById.get(String(id));
            if (!product) return;
            const current = cart.get(product.id) || 0;
            if (current >= MAX_QTY) {
                showToast('Has alcanzado el máximo de ' + MAX_QTY + ' unidades por producto.');
                return;
            }
            cart.set(product.id, current + 1);
            saveCart();
            updateCartUI();
            if (cartBadge) {
                cartBadge.classList.remove('bump');
                void cartBadge.offsetWidth;
                cartBadge.classList.add('bump');
            }
            showToast(product.name + ' añadido al carrito.');
        }

        function removeFromCart(id) {
            const key = String(id);
            const product = productById.get(key);
            if (!cart.has(key)) return;
            cart.delete(key);
            saveCart();
            updateCartUI();
            showToast((product ? product.name + ' quitado del carrito.' : 'Producto quitado del carrito.'));
            if (cart.size === 0) {
                if (cartCloseBtn) cartCloseBtn.focus();
            } else if (cartItemsEl) {
                const nextRemove = cartItemsEl.querySelector('.cart-remove');
                if (nextRemove) nextRemove.focus();
            }
        }

        function renderCartItems() {
            if (!cartItemsEl) return;
            cartItemsEl.textContent = '';
            cart.forEach((qty, id) => {
                const product = productById.get(id);
                if (!product) return;

                const item = el('li', 'cart-item');

                const img = document.createElement('img');
                img.className = 'cart-item-image';
                img.src = product.image;
                img.alt = '';
                img.width = 64;
                img.height = 64;
                item.appendChild(img);

                const info = el('div', 'cart-item-info');
                info.appendChild(el('p', 'cart-item-name', product.name));
                info.appendChild(el('p', 'cart-item-price', formatPrice(product.price) + ' / ud.'));

                const controls = el('div', 'cart-item-controls');
                const qtyControl = el('div', 'qty-control');

                const minus = el('button', 'qty-btn', '−');
                minus.type = 'button';
                minus.setAttribute('aria-label', 'Quitar una unidad de ' + product.name);
                minus.disabled = qty <= 1;
                minus.addEventListener('click', () => changeQty(id, qty - 1));

                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'qty-input';
                input.min = '1';
                input.max = String(MAX_QTY);
                input.step = '1';
                input.value = String(qty);
                input.setAttribute('aria-label', 'Cantidad de ' + product.name);
                input.addEventListener('change', () => {
                    const parsed = parseInt(input.value, 10);
                    if (isNaN(parsed)) {
                        input.value = String(qty);
                        return;
                    }
                    changeQty(id, parsed);
                });

                const plus = el('button', 'qty-btn', '+');
                plus.type = 'button';
                plus.setAttribute('aria-label', 'Añadir una unidad de ' + product.name);
                plus.disabled = qty >= MAX_QTY;
                plus.addEventListener('click', () => changeQty(id, qty + 1));

                qtyControl.appendChild(minus);
                qtyControl.appendChild(input);
                qtyControl.appendChild(plus);
                controls.appendChild(qtyControl);
                controls.appendChild(el('span', 'cart-item-subtotal', formatPrice(product.price * qty)));
                info.appendChild(controls);

                const remove = el('button', 'cart-remove');
                remove.type = 'button';
                remove.setAttribute('aria-label', 'Quitar ' + product.name + ' del carrito');
                remove.appendChild(createIcon('trash', 14));
                remove.appendChild(document.createTextNode(' Quitar'));
                remove.addEventListener('click', () => removeFromCart(id));
                info.appendChild(remove);

                item.appendChild(info);
                cartItemsEl.appendChild(item);
            });
        }

        function updateCartUI() {
            const count = getCartCount();
            if (cartBadge) cartBadge.textContent = String(count);
            if (cartBtn) {
                cartBtn.setAttribute('aria-label', 'Abrir carrito, ' + count + (count === 1 ? ' producto' : ' productos'));
            }
            if (cartTotalEl) cartTotalEl.textContent = formatPrice(getCartTotal());
            if (cartEmpty) cartEmpty.hidden = count > 0;
            if (cartItemsEl) cartItemsEl.hidden = count === 0;
            if (cartClearBtn) cartClearBtn.disabled = count === 0;
            renderCartItems();
        }

        function openCart() {
            if (!cartDrawer || !cartOverlay || !cartBtn) return;
            lastFocusBeforeCart = document.activeElement;
            cartDrawer.hidden = false;
            cartOverlay.hidden = false;
            document.body.classList.add('no-scroll');
            cartBtn.setAttribute('aria-expanded', 'true');
            if (cartCloseBtn) cartCloseBtn.focus();
        }

        function closeCart() {
            if (!cartDrawer || cartDrawer.hidden) return;
            cartDrawer.hidden = true;
            if (cartOverlay) cartOverlay.hidden = true;
            document.body.classList.remove('no-scroll');
            if (cartBtn) cartBtn.setAttribute('aria-expanded', 'false');
            if (lastFocusBeforeCart && typeof lastFocusBeforeCart.focus === 'function') {
                lastFocusBeforeCart.focus();
            } else if (cartBtn) {
                cartBtn.focus();
            }
        }

        function buildOrderMessage() {
            const whatsapp = config.whatsapp || {};
            const lines = [];
            lines.push(whatsapp.orderIntro || '¡Hola! Quiero hacer un pedido:');
            lines.push('');
            cart.forEach((qty, id) => {
                const product = productById.get(id);
                if (!product) return;
                lines.push('- ' + qty + ' x ' + product.name + ' (' + formatPrice(product.price * qty) + ')');
            });
            lines.push('');
            lines.push('Total: ' + formatPrice(getCartTotal()));
            if (whatsapp.orderOutro) {
                lines.push('');
                lines.push(whatsapp.orderOutro);
            }
            return lines.join('\n');
        }

        if (cartBtn) cartBtn.addEventListener('click', openCart);
        if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
        if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

        document.addEventListener('keydown', (event) => {
            if (!cartDrawer || cartDrawer.hidden) return;

            if (event.key === 'Escape') {
                event.preventDefault();
                closeCart();
                return;
            }

            if (event.key === 'Tab') {
                const focusables = Array.from(
                    cartDrawer.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]')
                ).filter((node) => node.offsetParent !== null);
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                const active = document.activeElement;
                if (event.shiftKey) {
                    if (active === first || !cartDrawer.contains(active)) {
                        event.preventDefault();
                        last.focus();
                    }
                } else if (active === last || !cartDrawer.contains(active)) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        if (whatsappOrderBtn) {
            whatsappOrderBtn.addEventListener('click', () => {
                if (cart.size === 0) {
                    showToast('Tu carrito está vacío. Añade productos antes de hacer el pedido por WhatsApp.');
                    return;
                }
                const opened = openWhatsApp(buildOrderMessage());
                if (!opened) {
                    showToast('Configura un número de WhatsApp válido en config.js.');
                }
            });
        }

        if (cartClearBtn) {
            cartClearBtn.addEventListener('click', () => {
                if (cart.size === 0) return;
                cart.clear();
                saveCart();
                updateCartUI();
                showToast('Carrito vaciado.');
                if (cartCloseBtn) cartCloseBtn.focus();
            });
        }

        /* ---------- Arranque de la tienda ---------- */
        renderTestimonials();
        buildCategoryTabs();
        buildFooterCategories();
        syncCategoryUI();
        renderProducts();
        loadCart();
        updateCartUI();
        updateCarousel();
    }

    /* ====================================
       INICIO
       ==================================== */
    document.addEventListener('DOMContentLoaded', () => {
        if (!config) {
            console.error('No se encontró window.NATURAGLOW_CONFIG. Revisa config.js.');
            return;
        }
        applyTheme();
        applyBrand();
        applyStaticContent();
        setupDemoNotice();
        updateYear();
        setupMobileMenu();
        setupNewsletter();
        setupEffects();

        if (byId('productsGrid')) {
            initShop();
        }
        setupCounterObserver();
    });
})();
