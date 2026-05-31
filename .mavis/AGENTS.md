# Project Agents Memory

## HTML to Next.js Migration - Medicate Template

### Template Structure (2026-05-30)
- **Original**: Medicate – Health & Medical HTML Template
- **Target**: Next.js 14 with App Router
- **Dependencies**: next@14, react@18, react-dom@18, swiper@11

### Key Decisions
1. **CSS Strategy**: Copied all original CSS files to `src/styles/` for reference. `globals.css` imports them all temporarily for migration phase. In production, should migrate to CSS Modules or Tailwind.
2. **Assets Location**: All static assets (images, fonts) go to `/public/` with original folder structure preserved.
3. **JS Files**: Original jQuery/Vanilla JS scripts copied to `src/scripts/` - will need React equivalents.

### Directory Mapping
| Original | Next.js Location |
|----------|------------------|
| `/css/` | `/src/styles/` |
| `/js/` | `/src/scripts/` |
| `/fonts/` | `/public/fonts/` |
| `/images/` | `/public/images/` |
| `/rev/` | `/public/rev/` |

### Original Template Assets
- **CSS (9 files)**: animations.min.css, bootstrap.min.css, ionicons.min.css, jquery.mCustomScrollbar.min.css, magnific-popup.min.css, owl.carousel.min.css, progressbar.css, responsive.css, style.css
- **JS (12 files)**: bootstrap.min.js, calculator.js, custom.js, isotope.pkgd.min.js, jquery*.js, owl.carousel.min.js, progressbar.js, rev-custom.js, wow.min.js
- **Fonts**: flaticon, font-awesome, ionicons, themify-icons
- **Images**: ~30 subfolders including About-us, blog, services, team, testimonial, process, etc.
- **Revolution Slider**: rev/assets, rev/css, rev/fonts, rev/js

### Next Steps (for other agents)
1. Run `npm install` to install dependencies
2. Migrate HTML sections to React components
3. Replace jQuery interactions with React hooks/useEffect
4. Replace Revolution Slider with Swiper or another React-compatible slider
5. Migrate from global CSS to CSS Modules or Tailwind
