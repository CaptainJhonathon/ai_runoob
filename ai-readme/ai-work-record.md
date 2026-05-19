# ai-runoob Work Record

> Auto-generated progress log for the ai-runoob tutorial project.

---

## Project Overview

**Goal:** Build AI-generated tutorials covering both beginners and professionals using a dual-layer design (professional content + hyperlinked glossary terms).

**Stack:** Pure static website (HTML, CSS, JavaScript). No build system.

**Source Directory:** `/src/` (per project rules)

---

## Phase 1: Spring Framework Tutorial (COMPLETED)

### Created Files
| Type | Count | Files |
|------|-------|-------|
| Tutorial Pages | 6 | `spring-overview`, `spring-core`, `spring-boot`, `spring-data`, `spring-security`, `spring-web` |
| Glossary Terms | 39 | IoC, DI, Bean, ApplicationContext, AOP, ORM, JPA, Hibernate, JWT, OAuth2, REST API, JSON, CORS, etc. |
| Core Assets | 3 | `index.html`, `css/style.css`, `js/main.js` |

### Key Design Decisions
- Dual-layer content: professional text as base, hyperlinked terms for beginners
- Each glossary page has: Simple Explanation, Analogy, Technical Explanation, Code Examples
- Consistent navigation, breadcrumb, code copy buttons

---

## Phase 2: MyBatis + Android Tutorials (COMPLETED)

### Created Files
| Tutorial | Pages | Glossary Terms Added |
|----------|-------|---------------------|
| MyBatis | 3 (overview, core, advanced) | 8 (sql-mapping, dynamic-sql, result-map, sql-session, mapper-interface, type-handler, mybatis-cache, batch-operation) |
| MyBatis-Spring | 1 (overview) | — |
| Android Java | 3 (overview, ui, data) | 7 (activity, fragment, intent, recyclerview, android-lifecycle, sharedpreferences, sqlite) |
| Android Kotlin | 3 (overview, ui, data) | 7 (jetpack-compose, viewmodel, livedata, room, coroutine, retrofit, null-safety) |

### Total After Phase 2
- **16 tutorial pages** across 5 tutorial series
- **61 glossary terms**
- **78 total HTML files**

---

## Phase 3: "The Tree" + Index Reorganization (COMPLETED)

### Features Implemented
- Interactive hierarchical tree on homepage
- Visual connector lines (vertical/horizontal)
- Collapsible branches with ⊕/⊖ toggle buttons
- Expand All / Collapse All controls
- Color-coded status indicators (Done/In Progress/Planned)
- Direct navigation from any tree node
- Keyboard navigation (Arrow keys, Enter, Space)
- Responsive design for mobile
- Category-organized tutorial cards
- Quick-access glossary grid on homepage
- "How to Use" section for professionals/beginners

---

## Phase 4: Optimization (COMPLETED)

### 4.1 Removed Unused Assets
| Action | Savings |
|--------|---------|
| Deleted `src/hlibs/echarts.js` | 3.7 MB |
| Kept `echarts.min.js` for future use | — |
| **Total saved** | **3.7 MB** |

### 4.2 Fixed Broken Links
| Issue | Files Fixed |
|-------|-------------|
| `../glossary/` cross-references in glossary pages | authentication.html, cors.html, jpa.html, json.html, reactive-programming.html, rest-api.html, servlet-filter.html |
| `specification.html` missing target | jpa.html (removed link) |
| **Total fixes** | **8 files** |

### 4.3 Created Glossary Index Page
- **File:** `src/glossary/index.html`
- **Features:**
  - All 61 terms organized by 10 categories
  - Real-time search/filter with JavaScript
  - Direct links to every glossary term
  - Fixed the "Browse All 61 Terms" button on homepage

### 4.4 CSS Split Optimization
| File | Size | Loaded On | Purpose |
|------|------|-----------|---------|
| `style.css` | 8.7 KB | All pages | Shared base styles (reset, header, nav, footer, typography, code, info boxes, print styles) |
| `home.css` | 10.8 KB | index.html only | Tree, cards, glossary grid, usage section, glossary index styles |
| `base.css` | 2.6 KB | — | Archive of original split (not used) |

**Benefit:** Tutorial and glossary pages no longer download ~10KB of unused homepage CSS.

### 4.5 Enhanced JavaScript (`main.js`)

#### New Features
| Feature | Description |
|---------|-------------|
| **Dark Mode** | Toggle button in nav, persists in localStorage, respects `prefers-color-scheme` |
| **Back to Top** | Fixed button appears after scrolling 400px |
| **Improved Tooltips** | Single reusable tooltip element, positioned with mouse, no memory leaks |
| **Clipboard Error Handling** | `.catch()` for browsers blocking clipboard access |
| **Skip Link** | Accessibility: "Skip to content" link for keyboard users |
| **Print Styles** | `@media print` hides nav/footer, optimizes layout |
| **ARIA Attributes** | `aria-current="page"` on active nav links |

#### Refactored Code
- Modular functions with clear separation
- `requestAnimationFrame` for scroll handler (performance)
- Consistent code style

### 4.6 Accessibility Improvements
- Skip-to-content link
- `aria-expanded` on tree toggles
- `aria-label` on copy buttons
- `aria-current` on active navigation
- Visible focus states

---

## Phase 5: AI Tutorial Series (COMPLETED)

### Created Files
| Type | Count | Files |
|------|-------|-------|
| Tutorial Pages | 3 | `ai-overview`, `ai-deep-learning`, `ai-llm` |
| Glossary Terms | 14 | AI, ML, Neural Network, Deep Learning, Transformer, LLM, Gradient Descent, Backpropagation, Activation Function, CNN, RNN, Tokenization, Embedding, Prompt Engineering |

### Tutorial Structure
**AI & Machine Learning Overview** — Supervised/unsupervised/reinforcement learning, AI pipeline, frameworks, first scikit-learn model
**Deep Learning & Neural Networks** — Perceptrons, activation functions, backpropagation, CNNs, RNNs/LSTMs, Transformers
**Large Language Models** — Tokenization, embeddings, prompt engineering, RAG, OpenAI API, Hugging Face, ethics

### Key Design Decisions
- Python code examples (standard for AI/ML)
- Complete runnable snippets with imports
- Dual-layer design maintained throughout
- 14 glossary terms organized into AI Core, AI Math, AI Architecture, NLP, AI Application categories

---

## Current Project Stats

```
src/
├── index.html                          # Homepage with The Tree
├── css/
│   ├── style.css                       # Shared base styles (8.7 KB)
│   └── home.css                        # Homepage-only styles (10.8 KB)
├── js/
│   └── main.js                         # Core + enhanced features (9.9 KB)
├── pages/                              # 20 tutorial pages
│   ├── spring-*.html  (6 files)
│   ├── mybatis-*.html (3 files)
│   ├── mybatis-spring-*.html (1 file)
│   ├── android-java-*.html (3 files)
│   ├── android-kotlin-*.html (3 files)
│   └── ai-*.html (3 files)
├── glossary/                           # 76 files (75 terms + index)
│   ├── index.html                      # Glossary index with search
│   └── *.html (61 term definitions)
└── hlibs/
    └── echarts.min.js                  # Reserved for future charts (1.1 MB)
```

| Metric | Value |
|--------|-------|
| Tutorial Series | 6 |
| Tutorial Pages | 20 |
| Glossary Terms | 75 |
| Total HTML Files | 96 |
| CSS Files | 2 |
| JS Files | 1 |
| Zero Broken Links | ✅ Verified |

---

## Remaining TODOs (Future Work)

### High Priority
- [ ] **HTML Template System:** 77 pages still repeat header/nav/footer. Consider a build step or JS templating to inject shared layout.
- [ ] **Global Search:** Add a search box that indexes all tutorial content and glossary terms.

### Medium Priority
- [ ] **Mobile Hamburger Menu:** Nav wraps awkwardly on small screens.
- [ ] **Progress Tracking:** Track which tutorials user has visited (localStorage).
- [ ] **SEO Meta Tags:** Add descriptions, Open Graph tags.

### Low Priority
- [ ] **ECharts Integration:** Actually use the library for something (progress charts, topic maps).
- [ ] **Code Syntax Highlighting:** Add a lightweight highlighter (Prism.js) for better code readability.
- [ ] **Breadcrumb on Glossary Pages:** Make "Glossary" in breadcrumb clickable to glossary/index.html.

---

## Design Principles Maintained

1. **Dual-layer design** — Professional content + beginner glossary links
2. **Pure static website** — No build system, no backend
3. **Source under `/src/`** — Per project rules
4. **Code in significant style** — Styled code blocks, copy buttons
5. **Consistent navigation** — Every page has header, nav, breadcrumb, footer
6. **Responsive** — Works on desktop, tablet, mobile

---

*Last updated: 2026-05-19*
