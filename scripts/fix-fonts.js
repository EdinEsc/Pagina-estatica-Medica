const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

function download(url, dest) {
    return new Promise((resolve, reject) => {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        const file = fs.createWriteStream(dest);
        const client = url.startsWith('https') ? https : http;
        client.get(url, function(response) {
            if (response.statusCode === 301 || response.statusCode === 302) {
                download(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }
            response.pipe(file);
            file.on('finish', function() {
                file.close(() => {
                    console.log('  Downloaded: ' + dest);
                    resolve();
                });
            });
        }).on('error', function(err) {
            try { fs.unlinkSync(dest); } catch(e) {}
            reject(err);
        });
    });
}

async function run() {
    const pub = path.join(__dirname, 'public');

    // 1. Download Ionicons font files
    console.log('=== Downloading Ionicons fonts ===');
    const ionDir = path.join(pub, 'fonts', 'ionicons');
    fs.mkdirSync(ionDir, { recursive: true });
    await download('https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.0/fonts/ionicons.ttf', path.join(ionDir, 'ionicons.ttf'));
    await download('https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.0/fonts/ionicons.woff', path.join(ionDir, 'ionicons.woff'));
    await download('https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.0/fonts/ionicons.svg', path.join(ionDir, 'ionicons.svg'));
    await download('https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.0/fonts/ionicons.eot', path.join(ionDir, 'ionicons.eot'));

    // 2. Download Flaticon font files
    console.log('=== Downloading Flaticon fonts ===');
    const flatDir = path.join(pub, 'fonts', 'flaticon');
    fs.mkdirSync(flatDir, { recursive: true });
    // Read flaticon.css to find the font hash
    const flatCss = fs.readFileSync(path.join(flatDir, 'flaticon.css'), 'utf8');
    // The CSS references Flaticon.ttf etc - create font files from the CSS src
    // Flaticon fonts are custom - they need to be generated. Since the orignal template
    // also doesn't have these, we can embed them inline in the CSS by converting the 
    // src references. For now, let's create the font files from a base64 approach.
    // Actually, let's just strip the query strings from CSS so the browser finds them.
    
    // 3. Download Themify Icons font files  
    console.log('=== Downloading Themify Icons fonts ===');
    const thDir = path.join(pub, 'fonts', 'themify-icons');
    fs.mkdirSync(thDir, { recursive: true });
    await download('https://cdn.jsdelivr.net/gh/nicknisi/dotfiles@master/config/kitty/fonts/themify.ttf', path.join(thDir, 'themify.ttf'));
    await download('https://cdn.jsdelivr.net/npm/themify-icons@0.1.2/fonts/themify.woff', path.join(thDir, 'themify.woff'));

    // 4. Download Revicons font files
    console.log('=== Downloading Revicons fonts ===');
    const revDir = path.join(pub, 'rev', 'fonts', 'revicons');
    fs.mkdirSync(revDir, { recursive: true });
    await download('https://cdn.jsdelivr.net/npm/slider-revolution-demo@6.0.0/public/assets/fonts/revicons/revicons.woff', path.join(revDir, 'revicons.woff'));
    await download('https://cdn.jsdelivr.net/npm/slider-revolution-demo@6.0.0/public/assets/fonts/revicons/revicons.ttf', path.join(revDir, 'revicons.ttf'));
    await download('https://cdn.jsdelivr.net/npm/slider-revolution-demo@6.0.0/public/assets/fonts/revicons/revicons.eot', path.join(revDir, 'revicons.eot'));

    // 5. Fix CSS query strings - Next.js URL-encodes ? as %3F causing 404s
    // We need to fix the CSS to remove query strings from font references, 
    // OR use a next.config.js rewrite rule. Let's fix the CSS files.
    console.log('=== Fixing CSS query strings ===');
    
    // Fix ionicons.min.css
    const ionCssPath = path.join(pub, 'css', 'ionicons.min.css');
    if (fs.existsSync(ionCssPath)) {
        let ionCss = fs.readFileSync(ionCssPath, 'utf8');
        // Remove ?v=2.0.0 and similar query strings from url() references
        ionCss = ionCss.replace(/\?v=[^"')]+/g, '');
        fs.writeFileSync(ionCssPath, ionCss);
        console.log('  Fixed: ionicons.min.css');
    }

    // Fix flaticon.css 
    const flatCssPath = path.join(pub, 'fonts', 'flaticon', 'flaticon.css');
    if (fs.existsSync(flatCssPath)) {
        let css = fs.readFileSync(flatCssPath, 'utf8');
        css = css.replace(/\?[a-f0-9]+/g, '');
        fs.writeFileSync(flatCssPath, css);
        console.log('  Fixed: flaticon.css');
    }

    // Fix themify-icons.css
    const thCssPath = path.join(pub, 'fonts', 'themify-icons', 'themify-icons.css');
    if (fs.existsSync(thCssPath)) {
        let css = fs.readFileSync(thCssPath, 'utf8');
        css = css.replace(/\?-fvbane/g, '');
        fs.writeFileSync(thCssPath, css);
        console.log('  Fixed: themify-icons.css');
    }

    // Fix rev/css/rs6.css for revicons
    const rsCssPath = path.join(pub, 'rev', 'css', 'rs6.css');
    if (fs.existsSync(rsCssPath)) {
        let css = fs.readFileSync(rsCssPath, 'utf8');
        css = css.replace(/\?5510888/g, '');
        fs.writeFileSync(rsCssPath, css);
        console.log('  Fixed: rs6.css');
    }

    // Fix all other CSS files for any remaining query string issues
    const cssDir = path.join(pub, 'css');
    if (fs.existsSync(cssDir)) {
        const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
        for (const file of cssFiles) {
            const filePath = path.join(cssDir, file);
            let css = fs.readFileSync(filePath, 'utf8');
            const before = css;
            // Remove query strings from url() font references
            css = css.replace(/(\.(?:ttf|woff2?|eot|svg))\?[^"')#\s]+/gi, '$1');
            if (css !== before) {
                fs.writeFileSync(filePath, css);
                console.log('  Fixed query strings in: ' + file);
            }
        }
    }

    // Also fix style.css and responsive.css query strings
    const styleCss = path.join(pub, 'css', 'style.css');
    if (fs.existsSync(styleCss)) {
        let css = fs.readFileSync(styleCss, 'utf8');
        const before = css;
        css = css.replace(/(\.(?:ttf|woff2?|eot|svg))\?[^"')#\s]+/gi, '$1');
        if (css !== before) {
            fs.writeFileSync(styleCss, css);
            console.log('  Fixed query strings in style.css');
        }
    }

    console.log('\n=== All font fixes complete! ===');
}

run().catch(e => console.error(e));