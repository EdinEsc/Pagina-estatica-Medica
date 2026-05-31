const fs = require('fs');
const path = require('path');

const htmlFiles = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

const routes = {
  '1-column-blog.html': 'blog/1-column',
  '2-column-blog.html': 'blog/2-column',
  '2-column-slider.html': 'projects/2-column-slider',
  '2-column.html': 'projects/2-column',
  '3-column-blog.html': 'blog/3-column',
  '3-column-slider-wide.html': 'projects/3-column-slider-wide',
  '3-column-slider.html': 'projects/3-column-slider',
  '3-column-wide.html': 'projects/3-column-wide',
  '3-column.html': 'projects/3-column',
  '4-column-slider-wide.html': 'projects/4-column-slider-wide',
  '4-column-slider.html': 'projects/4-column-slider',
  '4-column-wide.html': 'projects/4-column-wide',
  '404.html': 'not-found.jsx',
  'about-us.html': 'about',
  'angioplasty-services.html': 'services/angioplasty',
  'cardiology-services.html': 'services/cardiology',
  'contact-us.html': 'contact',
  'dental-services.html': 'services/dental',
  'doctor-1.html': 'doctors', // guessing
  'endocrinology-services.html': 'services/endocrinology',
  'eye-care-services.html': 'services/eye-care',
  'faq.html': 'faq',
  'get-the-exercise-limited-mobility.html': 'blog/get-the-exercise-limited-mobility',
  'home-visit.html': 'projects/[id]', // guessing
  'index-2.html': 'home-2',
  'index-3.html': 'home-3',
  'index-4.html': 'home-4',
  'index-5.html': 'home-5',
  'index-6.html': 'home-6',
  'index-7.html': 'home-7',
  'index-8.html': 'home-8',
  'index-9.html': 'home-9',
  'index.html': 'page.tsx', // root
  'left-sidebar.html': 'blog/left-sidebar',
  'make-appoinment.html': 'make-appointment',
  'masonry.html': 'projects/masonry',
  'nurology-service.html': 'services/neurology',
  'orthopaedics-services.html': 'services/orthopaedics',
  'our-doctor.html': 'doctor/[id]', // guessing
  'our-plan.html': 'our-plan',
  'our-process.html': 'our-process',
  'our-services.html': 'our-services',
  'right-sidebar.html': 'blog/right-sidebar',
  'rmi-services.html': 'services/rmi',
  'standard.html': 'projects/standard'
};

const missing = [];
for (const file of htmlFiles) {
  const route = routes[file];
  if (!route) {
    missing.push(file + ' (no route mapped)');
    continue;
  }
  
  // Check if it actually exists
  if (route.endsWith('.jsx') || route.endsWith('.tsx')) {
    const routePath = path.join(__dirname, 'src', 'app', route);
    if (!fs.existsSync(routePath)) {
      missing.push(file + ' -> ' + route + ' DOES NOT EXIST');
    }
  } else {
    const routePathJsx = path.join(__dirname, 'src', 'app', route, 'page.jsx');
    const routePathTsx = path.join(__dirname, 'src', 'app', route, 'page.tsx');
    if (!fs.existsSync(routePathJsx) && !fs.existsSync(routePathTsx)) {
      missing.push(file + ' -> ' + route + ' DOES NOT EXIST');
    }
  }
}

console.log('Missing mappings or files:');
console.log(missing);