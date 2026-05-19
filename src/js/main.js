/**
 * ai-runoob Main JavaScript
 * Core functionality for all pages
 */

document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    highlightCurrentNav();
    initTermTooltips();
    initCodeCopy();
    initBackToTop();
    initSmoothScroll();
});

/* ============================================
   Theme (Dark Mode)
   ============================================ */

function initTheme() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved === 'dark' || (!saved && prefersDark);

    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggle.textContent = '☀️';
    }

    toggle.addEventListener('click', () => {
        const isDarkNow = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDarkNow) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            toggle.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggle.textContent = '☀️';
        }
    });
}

/* ============================================
   Navigation
   ============================================ */

function highlightCurrentNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPath = new URL(link.href, window.location.origin).pathname;
        const isActive = currentPath === linkPath || currentPath.endsWith(linkPath);
        link.classList.toggle('active', isActive);
        if (isActive) link.setAttribute('aria-current', 'page');
    });
}

/* ============================================
   Term Tooltips
   ============================================ */

function initTermTooltips() {
    const tooltip = document.createElement('div');
    tooltip.className = 'term-tooltip';
    tooltip.style.cssText = `
        position: fixed; background: #2d3436; color: white;
        padding: 0.5rem 0.75rem; border-radius: 6px;
        font-size: 0.85rem; z-index: 1000;
        white-space: nowrap; pointer-events: none;
        opacity: 0; transition: opacity 0.2s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    document.body.appendChild(tooltip);

    document.querySelectorAll('.term-link').forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            const text = link.getAttribute('data-tooltip') || 'Click to learn more';
            tooltip.textContent = text;
            tooltip.style.opacity = '1';
            positionTooltip(e, tooltip);
        });

        link.addEventListener('mousemove', (e) => positionTooltip(e, tooltip));

        link.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });
    });
}

function positionTooltip(e, tooltip) {
    const x = e.clientX;
    const y = e.clientY + 24;
    const rect = tooltip.getBoundingClientRect();
    const winW = window.innerWidth;

    let left = x - rect.width / 2;
    if (left < 8) left = 8;
    if (left + rect.width > winW - 8) left = winW - rect.width - 8;

    tooltip.style.left = left + 'px';
    tooltip.style.top = y + 'px';
}

/* ============================================
   Code Copy
   ============================================ */

function initCodeCopy() {
    document.querySelectorAll('pre').forEach(pre => {
        if (pre.querySelector('.copy-button')) return;

        const button = document.createElement('button');
        button.className = 'copy-button';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy code to clipboard');
        button.style.cssText = `
            position: absolute; top: 0.5rem; right: 0.5rem;
            background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25);
            color: #dfe6e9; padding: 0.3rem 0.8rem; border-radius: 4px;
            font-size: 0.8rem; cursor: pointer; opacity: 0;
            transition: opacity 0.2s ease, background 0.2s ease;
        `;

        pre.style.position = 'relative';
        pre.appendChild(button);

        pre.addEventListener('mouseenter', () => button.style.opacity = '1');
        pre.addEventListener('mouseleave', () => button.style.opacity = '0');

        button.addEventListener('click', async () => {
            const code = pre.querySelector('code') || pre;
            try {
                await navigator.clipboard.writeText(code.textContent);
                button.textContent = 'Copied!';
                button.style.background = 'rgba(109,179,63,0.4)';
                setTimeout(() => {
                    button.textContent = 'Copy';
                    button.style.background = 'rgba(255,255,255,0.15)';
                }, 2000);
            } catch (err) {
                button.textContent = 'Failed';
                setTimeout(() => button.textContent = 'Copy', 2000);
            }
        });
    });
}

/* ============================================
   Back to Top
   ============================================ */

function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Back to top');
    btn.setAttribute('title', 'Back to top');
    document.body.appendChild(btn);

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                btn.classList.toggle('visible', window.scrollY > 400);
                ticking = false;
            });
            ticking = true;
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================
   Smooth Scroll for Anchors
   ============================================ */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ============================================
   The Tree — Homepage Only
   ============================================ */

function initTree() {
    initTreeToggles();
    initTreeControls();
    initTreeKeyboardNav();
}

function initTreeToggles() {
    document.querySelectorAll('.tree-toggle').forEach(toggle => {
        toggle.setAttribute('tabindex', '0');
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleBranch(this);
        });
    });
}

function toggleBranch(toggleBtn) {
    const targetId = toggleBtn.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (!target) return;

    const isCollapsed = target.classList.contains('collapsed');
    if (isCollapsed) {
        target.classList.remove('collapsed');
        target.style.display = '';
        toggleBtn.textContent = '⊖';
        toggleBtn.setAttribute('aria-expanded', 'true');
    } else {
        target.classList.add('collapsed');
        target.style.display = 'none';
        toggleBtn.textContent = '⊕';
        toggleBtn.setAttribute('aria-expanded', 'false');
    }
}

function initTreeControls() {
    const expandBtn = document.getElementById('expandAll');
    const collapseBtn = document.getElementById('collapseAll');

    if (expandBtn) {
        expandBtn.addEventListener('click', () => {
            document.querySelectorAll('.tree-children').forEach(c => {
                c.classList.remove('collapsed');
                c.style.display = '';
            });
            document.querySelectorAll('.tree-toggle').forEach(t => {
                t.textContent = '⊖';
                t.setAttribute('aria-expanded', 'true');
            });
        });
    }

    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            document.querySelectorAll('.tree-children').forEach(c => {
                c.classList.add('collapsed');
                c.style.display = 'none';
            });
            document.querySelectorAll('.tree-toggle').forEach(t => {
                t.textContent = '⊕';
                t.setAttribute('aria-expanded', 'false');
            });
        });
    }
}

function initTreeKeyboardNav() {
    const tree = document.getElementById('tutorialTree');
    if (!tree) return;

    tree.addEventListener('keydown', function(e) {
        const focused = document.activeElement;
        if (!focused.classList.contains('tree-toggle')) return;

        const targetId = focused.getAttribute('data-target');
        const target = document.getElementById(targetId);
        const isExpanded = focused.getAttribute('aria-expanded') === 'true';

        switch (e.key) {
            case 'ArrowRight':
                e.preventDefault();
                if (!isExpanded && target) toggleBranch(focused);
                break;
            case 'ArrowLeft':
                e.preventDefault();
                if (isExpanded && target) toggleBranch(focused);
                break;
            case 'Enter':
            case ' ':
                e.preventDefault();
                toggleBranch(focused);
                break;
        }
    });
}
