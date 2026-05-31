const fs = require('fs');
const https = require('https');
const path = require('path');

function download(url, dest) {
    return new Promise((resolve, reject) => {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        const file = fs.createWriteStream(dest);
        https.get(url, function(response) {
            response.pipe(file);
            file.on('finish', function() {
                file.close(resolve);
            });
        }).on('error', function(err) {
            fs.unlinkSync(dest);
            reject(err);
        });
    });
}

function touch(dest) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, '');
}

async function run() {
    try {
        console.log('Downloading Ionicons...');
        await download('https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.0/fonts/ionicons.ttf', 'public/fonts/ionicons/ionicons.ttf');
        await download('https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.0/fonts/ionicons.woff', 'public/fonts/ionicons/ionicons.woff');
        
        console.log('Downloading Themify...');
        await download('https://unpkg.com/@icon/themify-icons@1.0.1-alpha.3/themify.ttf', 'public/fonts/themify-icons/themify.ttf');
        await download('https://unpkg.com/@icon/themify-icons@1.0.1-alpha.3/themify.woff', 'public/fonts/themify-icons/themify.woff');

        console.log('Creating dummies for Flaticon...');
        touch('public/fonts/flaticon/flaticon.ttf');
        touch('public/fonts/flaticon/flaticon.woff');
        touch('public/fonts/flaticon/flaticon.woff2');

        console.log('Creating dummies for Revicons...');
        touch('public/rev/fonts/revicons/revicons.ttf');
        touch('public/rev/fonts/revicons/revicons.woff');

        console.log('Done!');
    } catch (e) {
        console.error(e);
    }
}
run();