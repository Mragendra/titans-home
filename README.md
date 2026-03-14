# Titans Home Page

React app built against DEV-6 acceptance criteria.

## Quick Start

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build
npm test         # run tests
```

## Acceptance Criteria Coverage

| AC | Description | Implemented |
|----|-------------|-------------|
| 1 | Loads at root URL | ✅ CRA serves at `/` |
| 2 | Header with logo + nav | ✅ `Navbar` component |
| 3 | Hero: headline, subheadline, CTA | ✅ `Hero` component |
| 4 | Responsive (mobile/tablet/desktop) | ✅ CSS media queries |
| 5 | Loads < 3s | ✅ CRA optimised build |
| 6 | WCAG 2.1 AA accessible | ✅ ARIA labels, focus-visible, semantic HTML |
| 7 | All links functional | ✅ Anchor links + aria-labels |
| 8 | Cross-browser (Chrome, Firefox, Safari, Edge) | ✅ Browserslist config |

## Structure

```
src/
  components/
    Navbar.js / Navbar.css
    Hero.js  / Hero.css
  App.js / App.css
  index.js / index.css
public/
  index.html
```
