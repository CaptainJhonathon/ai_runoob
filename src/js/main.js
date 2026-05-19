/**
 * ai-runoob Main JavaScript
 * Handles interactive features for the tutorial site
 */

document.addEventListener('DOMContentLoaded', function() {
    // Highlight current navigation item
    highlightCurrentNav();
    
    // Initialize term tooltip previews
    initTermTooltips();
    
    // Add copy-to-clipboard for code blocks
    initCodeCopy();
});

/**
 * Highlight the current page in navigation
 */
function highlightCurrentNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPath = new URL(link.href, window.location.origin).pathname;
        if (currentPath === linkPath || currentPath.endsWith(linkPath)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Initialize tooltip previews for term links
 */
function initTermTooltips() {
    const termLinks = document.querySelectorAll('.term-link');
    
    termLinks.forEach(link => {
        link.addEventListener('mouseenter', showTooltip);
        link.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const link = e.target;
    const tooltip = document.createElement('div');
    tooltip.className = 'term-tooltip';
    tooltip.textContent = 'Click to learn more about this term';
    
    // Simple styling for tooltip
    tooltip.style.cssText = `
        position: absolute;
        background: #2d3436;
        color: white;
        padding: 0.5rem 0.75rem;
        border-radius: 6px;
        font-size: 0.85rem;
        z-index: 1000;
        white-space: nowrap;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s ease;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = link.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.bottom + 8) + 'px';
    
    // Trigger reflow
    tooltip.offsetHeight;
    tooltip.style.opacity = '1';
    
    link._tooltip = tooltip;
}

function hideTooltip(e) {
    const link = e.target;
    if (link._tooltip) {
        link._tooltip.remove();
        link._tooltip = null;
    }
}

/**
 * Add copy buttons to code blocks
 */
function initCodeCopy() {
    const codeBlocks = document.querySelectorAll('pre');
    
    codeBlocks.forEach(pre => {
        const button = document.createElement('button');
        button.className = 'copy-button';
        button.textContent = 'Copy';
        button.style.cssText = `
            position: absolute;
            top: 0.5rem;
            right: 0.5rem;
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.2);
            color: #dfe6e9;
            padding: 0.25rem 0.75rem;
            border-radius: 4px;
            font-size: 0.8rem;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.2s ease;
        `;
        
        pre.style.position = 'relative';
        pre.appendChild(button);
        
        pre.addEventListener('mouseenter', () => button.style.opacity = '1');
        pre.addEventListener('mouseleave', () => button.style.opacity = '0');
        
        button.addEventListener('click', () => {
            const code = pre.querySelector('code') || pre;
            navigator.clipboard.writeText(code.textContent).then(() => {
                button.textContent = 'Copied!';
                setTimeout(() => button.textContent = 'Copy', 2000);
            });
        });
    });
}
