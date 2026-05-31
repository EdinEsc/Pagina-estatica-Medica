const fs = require('fs');
const path = require('path');

const BASE = 'C:\\PROYECTO-Next.js\\Medicate – Health & Medical HTML Template';
const APP = path.join(process.cwd(), 'src', 'app');

// Complete mapping: HTML file -> Next.js route directory
const mapping = [
  // Main pages
  { html: 'index.html', route: '', component: 'HomePage' },
  { html: 'index-2.html', route: 'home-2', component: 'Home2Page' },
  { html: 'index-3.html', route: 'home-3', component: 'Home3Page' },
  { html: 'index-4.html', route: 'home-4', component: 'Home4Page' },
  { html: 'index-5.html', route: 'home-5', component: 'Home5Page' },
  { html: 'index-6.html', route: 'home-6', component: 'Home6Page' },
  { html: 'index-7.html', route: 'home-7', component: 'Home7Page' },
  { html: 'index-8.html', route: 'home-8', component: 'Home8Page' },
  { html: 'index-9.html', route: 'home-9', component: 'Home9Page' },
  { html: 'about-us.html', route: 'about', component: 'AboutPage' },
  { html: 'contact-us.html', route: 'contact', component: 'ContactPage' },
  { html: 'faq.html', route: 'faq', component: 'FaqPage' },
  { html: 'make-appoinment.html', route: 'make-appointment', component: 'MakeAppointmentPage' },
  { html: 'our-doctor.html', route: 'doctors', component: 'DoctorsPage' },
  { html: 'our-plan.html', route: 'our-plan', component: 'OurPlanPage' },
  { html: 'our-process.html', route: 'our-process', component: 'OurProcessPage' },
  { html: 'our-services.html', route: 'our-services', component: 'OurServicesPage' },
  
  // Doctor detail
  { html: 'doctor-1.html', route: 'doctor/[id]', component: 'DoctorDetailPage' },
  
  // Services
  { html: 'angioplasty-services.html', route: 'services/angioplasty', component: 'AngioplastyPage' },
  { html: 'cardiology-services.html', route: 'services/cardiology', component: 'CardiologyPage' },
  { html: 'dental-services.html', route: 'services/dental', component: 'DentalPage' },
  { html: 'endocrinology-services.html', route: 'services/endocrinology', component: 'EndocrinologyPage' },
  { html: 'eye-care-services.html', route: 'services/eye-care', component: 'EyeCarePage' },
  { html: 'nurology-service.html', route: 'services/neurology', component: 'NeurologyPage' },
  { html: 'orthopaedics-services.html', route: 'services/orthopaedics', component: 'OrthopaedicsPage' },
  { html: 'rmi-services.html', route: 'services/rmi', component: 'RmiPage' },
  
  // Blog pages
  { html: '1-column-blog.html', route: 'blog/1-column', component: 'Blog1ColumnPage' },
  { html: '2-column-blog.html', route: 'blog/2-column', component: 'Blog2ColumnPage' },
  { html: '3-column-blog.html', route: 'blog/3-column', component: 'Blog3ColumnPage' },
  { html: 'left-sidebar.html', route: 'blog/left-sidebar', component: 'BlogLeftSidebarPage' },
  { html: 'right-sidebar.html', route: 'blog/right-sidebar', component: 'BlogRightSidebarPage' },
  { html: 'get-the-exercise-limited-mobility.html', route: 'blog/get-the-exercise-limited-mobility', component: 'BlogSinglePage' },
  
  // Blog index (uses 3-column-blog as default)
  { html: '3-column-blog.html', route: 'blog', component: 'BlogIndexPage' },
  
  // Projects
  { html: 'home-visit.html', route: 'projects/[id]', component: 'ProjectDetailPage' },
  { html: '2-column.html', route: 'projects/2-column', component: 'Projects2ColumnPage' },
  { html: '2-column-slider.html', route: 'projects/2-column-slider', component: 'Projects2ColumnSliderPage' },
  { html: '3-column.html', route: 'projects/3-column', component: 'Projects3ColumnPage' },
  { html: '3-column-wide.html', route: 'projects/3-column-wide', component: 'Projects3ColumnWidePage' },
  { html: '3-column-slider.html', route: 'projects/3-column-slider', component: 'Projects3ColumnSliderPage' },
  { html: '3-column-slider-wide.html', route: 'projects/3-column-slider-wide', component: 'Projects3ColumnSliderWidePage' },
  { html: '4-column-slider.html', route: 'projects/4-column-slider', component: 'Projects4ColumnSliderPage' },
  { html: '4-column-slider-wide.html', route: 'projects/4-column-slider-wide', component: 'Projects4ColumnSliderWidePage' },
  { html: '4-column-wide.html', route: 'projects/4-column-wide', component: 'Projects4ColumnWidePage' },
  { html: 'masonry.html', route: 'projects/masonry', component: 'ProjectsMasonryPage' },
  { html: 'standard.html', route: 'projects/standard', component: 'ProjectsStandardPage' },
  
  // Projects index (uses standard as default)
  { html: 'standard.html', route: 'projects', component: 'ProjectsIndexPage' },
  
  // 404
  { html: '404.html', route: '__not-found__', component: 'NotFoundPage' },
];

function extractContent(htmlFile) {
  const html = fs.readFileSync(htmlFile, 'utf8');
  
  // Find end of </header> and its trailing comment
  let startIdx = html.indexOf('</header>');
  if (startIdx === -1) return null;
  
  // Skip past the </header> tag
  startIdx += '</header>'.length;
  
  // Skip the header-end comment block if present (e.g. <!--=== header end -->)
  const afterHeader = html.substring(startIdx, startIdx + 300);
  const commentMatch = afterHeader.match(/^\s*<!--[\s\S]*?-->/);
  if (commentMatch) {
    startIdx += commentMatch[0].length;
  }
  
  // Find start of footer
  let endIdx = html.indexOf('<footer');
  if (endIdx === -1) return null;
  
  // Go back to find the comment before footer (e.g. <!--=== Footer ===-->)
  const beforeFooter = html.substring(Math.max(0, endIdx - 300), endIdx);
  const lastComment = beforeFooter.lastIndexOf('<!--');
  if (lastComment !== -1) {
    endIdx = Math.max(0, endIdx - 300) + lastComment;
  }
  
  let content = html.substring(startIdx, endIdx);
  
  // Map HTML links to Next.js routes
  for (const entry of mapping) {
    if (entry.route === '__not-found__') continue;
    
    let hrefVal = entry.route;
    if (hrefVal.includes('[')) {
       // Special case for dynamic routes if the exact html matches
       if (entry.html === 'home-visit.html') hrefVal = 'projects/home-visit';
       else if (entry.html === 'doctor-1.html') hrefVal = 'doctor/1';
       else if (entry.html === 'get-the-exercise-limited-mobility.html') hrefVal = 'blog/get-the-exercise-limited-mobility';
    }
    
    const regex = new RegExp(`(href|action)=["']\\/?${entry.html}(\\#[^"']*)?["']`, 'g');
    content = content.replace(regex, `$1="/${hrefVal}$2"`);
  }
  
  // Replace index.html with root
  content = content.replace(/(href|action)=["']\/?index\.html(\#[^"']*)?["']/g, '$1="/$2"');

  // Fix remaining relative paths (images, css, js)
  content = content.replace(/(src|href)=["'](?![\/]|http|#|mailto|tel|javascript)([^"']+)["']/gi, '$1="/$2"');
  
  // Fix CSS url() paths
  content = content.replace(/url\(['"]?(?![\/]|http|#|data:)([^'"\)]+)['"]?\)/gi, 'url(/$1)');
  
  // Escape backticks and dollar signs for template literal
  content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');
  
  return content;
}

let successCount = 0;
let failCount = 0;

for (const entry of mapping) {
  const htmlPath = path.join(BASE, entry.html);
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`SKIP (not found): ${entry.html}`);
    failCount++;
    continue;
  }
  
  const content = extractContent(htmlPath);
  if (!content) {
    console.log(`FAIL (no header/footer): ${entry.html}`);
    failCount++;
    continue;
  }
  
  let outputPath;
  if (entry.route === '__not-found__') {
    outputPath = path.join(APP, 'not-found.jsx');
  } else {
    const routeDir = path.join(APP, entry.route);
    fs.mkdirSync(routeDir, { recursive: true });
    outputPath = path.join(routeDir, 'page.jsx');
  }
  
  // For dynamic routes [id] and [slug], we need special handling
  const isDynamic = entry.route.includes('[');
  
  let pageCode;
  if (isDynamic) {
    // Dynamic routes need generateStaticParams or similar
    if (entry.route === 'doctor/[id]') {
      pageCode = `export function generateStaticParams() {
  return [{ id: '1' }];
}

export default function ${entry.component}() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} suppressHydrationWarning />
  );
}
`;
    } else if (entry.route === 'projects/[id]') {
      pageCode = `export function generateStaticParams() {
  return [
    { id: 'home-visit' },
    { id: 'investigations' },
    { id: 'surgical' },
    { id: 'pediatrics-care' },
    { id: 'cardiology' },
    { id: 'treatments' },
    { id: 'quality-therapy' },
    { id: 'orthodontics' },
    { id: 'management' },
  ];
}

export default function ${entry.component}() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} suppressHydrationWarning />
  );
}
`;
    } else if (entry.route === 'blog/[slug]') {
      pageCode = `export function generateStaticParams() {
  return [{ slug: 'get-the-exercise-limited-mobility' }];
}

export default function ${entry.component}() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} suppressHydrationWarning />
  );
}
`;
    }
  } else {
    pageCode = `export default function ${entry.component}() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} suppressHydrationWarning />
  );
}
`;
  }
  
  fs.writeFileSync(outputPath, pageCode);
  console.log(`OK: ${entry.html} -> ${entry.route}`);
  successCount++;
}

console.log(`\nDone! Success: ${successCount}, Failed: ${failCount}`);