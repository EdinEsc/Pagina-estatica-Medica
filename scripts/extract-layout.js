const fs = require('fs');
const path = require('path');

const BASE = 'C:\\PROYECTO-Next.js\\Medicate – Health & Medical HTML Template';
const indexHtml = fs.readFileSync(path.join(BASE, 'index.html'), 'utf8');

// Copy of the mapping array to fix header/footer links
const mapping = [
    { html: 'index.html', route: '' },
    { html: 'index-2.html', route: 'home-2' },
    { html: 'index-3.html', route: 'home-3' },
    { html: 'index-4.html', route: 'home-4' },
    { html: 'index-5.html', route: 'home-5' },
    { html: 'index-6.html', route: 'home-6' },
    { html: 'index-7.html', route: 'home-7' },
    { html: 'index-8.html', route: 'home-8' },
    { html: 'index-9.html', route: 'home-9' },
    { html: 'about-us.html', route: 'about' },
    { html: 'contact-us.html', route: 'contact' },
    { html: 'faq.html', route: 'faq' },
    { html: 'make-appoinment.html', route: 'make-appointment' },
    { html: 'our-plan.html', route: 'our-plan' },
    { html: 'our-process.html', route: 'our-process' },
    { html: 'our-services.html', route: 'our-services' },
    { html: 'angioplasty-services.html', route: 'services/angioplasty' },
    { html: 'cardiology-services.html', route: 'services/cardiology' },
    { html: 'dental-services.html', route: 'services/dental' },
    { html: 'endocrinology-services.html', route: 'services/endocrinology' },
    { html: 'eye-care-services.html', route: 'services/eye-care' },
    { html: 'nurology-service.html', route: 'services/neurology' },
    { html: 'orthopaedics-services.html', route: 'services/orthopaedics' },
    { html: 'rmi-services.html', route: 'services/rmi' },
    { html: 'masonry.html', route: 'projects/masonry' },
    { html: 'home-visit.html', route: 'projects/home-visit' },
    { html: 'standard.html', route: 'projects/standard' },
    { html: '2-column-slider.html', route: 'projects/2-column-slider' },
    { html: '2-column.html', route: 'projects/2-column' },
    { html: '3-column-slider-wide.html', route: 'projects/3-column-slider-wide' },
    { html: '3-column-slider.html', route: 'projects/3-column-slider' },
    { html: '3-column-wide.html', route: 'projects/3-column-wide' },
    { html: '3-column.html', route: 'projects/3-column' },
    { html: '4-column-slider-wide.html', route: 'projects/4-column-slider-wide' },
    { html: '4-column-slider.html', route: 'projects/4-column-slider' },
    { html: '4-column-wide.html', route: 'projects/4-column-wide' },
    { html: '4-column.html', route: 'projects/4-column' },
    { html: '1-column-blog.html', route: 'blog/1-column' },
    { html: '2-column-blog.html', route: 'blog/2-column' },
    { html: '3-column-blog.html', route: 'blog/3-column' },
    { html: 'get-the-exercise-limited-mobility.html', route: 'blog/get-the-exercise-limited-mobility' },
    { html: 'left-sidebar.html', route: 'blog/left-sidebar' },
    { html: 'right-sidebar.html', route: 'blog/right-sidebar' },
    { html: 'our-doctor.html', route: 'doctors' },
    { html: 'doctor-1.html', route: 'doctor/1' }
];

function extractTag(html, startTag, endTag) {
    const startIdx = html.indexOf(startTag);
    const endIdx = html.indexOf(endTag) + endTag.length;
    if (startIdx > -1 && endIdx > -1) {
        let content = html.substring(startIdx, endIdx);
        
        // 1. Convert assets to absolute paths
        content = content.replace(/(src|href)=["'](?![\/]|http|#|mailto|tel|javascript)([^"']+)["']/gi, '$1="/$2"');
        
        // 2. Map all internal .html links to Next.js routes
        for (const entry of mapping) {
            // Match exactly /filename.html (since we just prefixed them with / in step 1)
            const regex = new RegExp(`href=["']\\/${entry.html}(\\#[^"']*)?["']`, 'g');
            content = content.replace(regex, `href="/${entry.route}$1"`);
            
            // Also match if it didn't get prefixed for some reason
            const regex2 = new RegExp(`href=["']${entry.html}(\\#[^"']*)?["']`, 'g');
            content = content.replace(regex2, `href="/${entry.route}$1"`);
        }

        // Clean up double slashes like href="//about"
        content = content.replace(/href=["']\/\/([^"']+)["']/g, 'href="/$1"');
        
        // Fix backticks and dollar signs for template literal
        content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');
        return content;
    }
    return null;
}

const headerContent = extractTag(indexHtml, '<header', '</header>');
const footerContent = extractTag(indexHtml, '<footer', '</footer>');

if (headerContent) {
    const headerCode = `export default function Header() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${headerContent}\` }} suppressHydrationWarning />
  );
}
`;
    fs.writeFileSync(path.join(__dirname, 'src', 'components', 'Header.jsx'), headerCode);
    console.log('Header extracted and links mapped!');
}

if (footerContent) {
    const footerCode = `export default function Footer() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${footerContent}\` }} suppressHydrationWarning />
  );
}
`;
    fs.writeFileSync(path.join(__dirname, 'src', 'components', 'Footer.jsx'), footerCode);
    console.log('Footer extracted and links mapped!');
}