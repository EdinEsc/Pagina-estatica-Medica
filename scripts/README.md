# Migration Scripts

This directory contains utility scripts used during the HTML template to Next.js migration.

## Scripts

### extract.js
Extracts content from `index.html` for the home page. Uses comment markers (`<!--============== Header end =================-->` and `<!--================================= Footer =================================-->`) to identify content boundaries. Outputs to `src/app/page.tsx`.

**Usage:** `node scripts/extract.js`

### extract-all.js
Batch extraction script that processes `index-2.html` through `index-9.html`. For each file, extracts content between `</header>` and `<footer>` tags and writes to `src/app/home-N/page.jsx`.

**Usage:** `node scripts/extract-all.js`

### extract-all-pages.js
Comprehensive batch extraction script with complete HTML-to-Next.js route mapping. Handles:
- Main pages (index, about, contact, FAQ, etc.)
- Dynamic routes (doctor detail, project detail, blog posts)
- Blog listing pages
- Projects/portfolio pages
- 404 page

Maps all internal `.html` links to Next.js routes automatically.

**Usage:** `node scripts/extract-all-pages.js`

**Output:** Generates page files under `src/app/` with proper route structure including `generateStaticParams()` for dynamic routes.

### extract-layout.js
Extracts header and footer components from the base template and writes them to `src/components/Header.jsx` and `src/components/Footer.jsx`. Includes link mapping to convert `.html` references to Next.js routes.

**Usage:** `node scripts/extract-layout.js`

**Output:** `src/components/Header.jsx`, `src/components/Footer.jsx`

### download-fonts.js
Downloads icon font files (Ionicons, Themify) from CDN and creates placeholder files for Flaticon and Revicons (which are custom fonts).

**Fonts downloaded:**
- Ionicons: .ttf, .woff
- Themify: .ttf, .woff
- Flaticon: placeholder .ttf, .woff, .woff2
- Revicons: placeholder .ttf, .woff

**Usage:** `node scripts/download-fonts.js`

### fix-fonts.js
Comprehensive font fix script that:
1. Downloads missing font files (Ionicons, Themify, Revicons)
2. Strips query strings from CSS `url()` references (Next.js URL-encodes `?` as `%3F` causing 404s)

**Usage:** `node scripts/fix-fonts.js`

### check_migration.js
Diagnostic script that lists all `.html` files in the root and all Next.js routes in `src/app/`. Useful for verifying migration completeness.

**Usage:** `node scripts/check_migration.js`

### check_migration_2.js
Advanced migration checker with route mapping. Verifies that each HTML file has a corresponding Next.js route and reports any missing pages.

**Usage:** `node scripts/check_migration_2.js`

**Output:** Lists of files with unmapped routes or missing page files.

### test-regex.js
Quick regex test utility for verifying link replacement patterns. Tests the regex used to convert HTML `href` attributes to Next.js routes.

**Usage:** `node scripts/test-regex.js`

---

## Common Workflow

1. **Initial setup:** Run `extract-layout.js` to create Header/Footer components
2. **Batch extraction:** Run `extract-all-pages.js` to generate all pages
3. **Fix fonts:** Run `fix-fonts.js` to download fonts and fix CSS
4. **Verify:** Run `check_migration_2.js` to verify completeness