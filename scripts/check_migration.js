const fs = require('fs');
const path = require('path');

const htmlFiles = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

const mapping = {
  'index.html': 'page.tsx',
  '404.html': 'not-found.jsx'
};

const getRoute = (htmlFile) => {
  if (mapping[htmlFile]) return mapping[htmlFile];
  let base = htmlFile.replace('.html', '');
  
  // Try to find the matching directory in src/app
  // We can just recursively search for page.tsx or page.jsx in src/app
  // But a simpler way is just to guess the route.
  return null;
}

const findMissing = () => {
  const allRoutes = [];
  const walk = (dir) => {
    const files = fs.readdirSync(dir);
    for (const f of files) {
      const fullPath = path.join(dir, f);
      if (fs.statSync(fullPath).isDirectory()) {
        walk(fullPath);
      } else if (f === 'page.tsx' || f === 'page.jsx' || f === 'not-found.jsx') {
        allRoutes.push(fullPath);
      }
    }
  };
  
  walk(path.join(__dirname, 'src', 'app'));
  
  console.log('Total HTML files:', htmlFiles.length);
  console.log('Total routes found:', allRoutes.length);
  
  // Let's just print them to see
  console.log('HTML FILES:');
  console.log(htmlFiles);
  console.log('\nROUTES:');
  console.log(allRoutes.map(r => r.replace(path.join(__dirname, 'src', 'app'), '')));
};

findMissing();