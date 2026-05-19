html  
css  
javascript (including libs)
    echarts

## External Libraries
- **ECharts** — Apache ECharts for data visualization (located at `src/hlibs/echarts.min.js`)

## Project Structure
```
src/
├── index.html              # Homepage with The Tree, tutorial cards, glossary
├── css/
│   └── style.css           # Global styles, tree, responsive design, code highlighting
├── js/
│   └── main.js             # Navigation, tooltips, code copy, tree toggles
├── pages/                  # Tutorial content (professional level)
│   ├── spring-*.html       # Spring Framework (6 pages)
│   ├── mybatis-*.html      # MyBatis (3 pages)
│   ├── mybatis-spring-*.html   # MyBatis-Spring (1 page)
│   ├── android-java-*.html     # Android Java (3 pages)
│   └── android-kotlin-*.html   # Android Kotlin (3 pages)
├── glossary/               # Beginner-friendly term explanations (61 files)
│   ├── ioc.html, di.html, bean.html, ...
│   ├── activity.html, fragment.html, ...
│   ├── coroutine.html, null-safety.html, ...
│   └── ... (and 50+ more)
└── hlibs/
    ├── echarts.js
    └── echarts.min.js
```

## File Naming Conventions
- Tutorial pages: `{topic}-{subtopic}.html` (kebab-case)
- Glossary pages: `{term-name}.html` (kebab-case)
- All glossary links use relative paths from the referencing file
- Pages in `pages/` use `../glossary/` to reference glossary
- Glossary uses sibling references for cross-links
