const fs = require('fs');

function extractAndSave(inputFile, outputFile, componentName) {
    if (!fs.existsSync(inputFile)) return;
    const html = fs.readFileSync(inputFile, 'utf8');

    let startIdx = html.indexOf('</header>');
    if (startIdx !== -1) {
        // Skip the header comment if it exists right after
        let commentEnd = html.indexOf('-->', startIdx);
        if (commentEnd !== -1 && commentEnd - startIdx < 200) {
            startIdx = commentEnd + 3;
        } else {
            startIdx += 9;
        }
    }

    let endIdx = html.indexOf('<footer');
    if (endIdx !== -1) {
        // Find the start of the comment before it
        let commentStart = html.lastIndexOf('<!--', endIdx);
        if (commentStart !== -1 && endIdx - commentStart < 200) {
            endIdx = commentStart;
        }
    }

    if (startIdx > -1 && endIdx > -1) {
        let content = html.substring(startIdx, endIdx);
        content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');
        const pageCode = `export default function ${componentName}() {\n  return (\n    <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} suppressHydrationWarning />\n  );\n}\n`;
        fs.writeFileSync(outputFile, pageCode);
        console.log(`SUCCESS: ${inputFile} -> ${outputFile}`);
    } else {
        console.log(`FAIL: ${inputFile} (startIdx: ${startIdx}, endIdx: ${endIdx})`);
    }
}

for (let i = 2; i <= 9; i++) {
    extractAndSave(`index-${i}.html`, `src/app/home-${i}/page.jsx`, `Home${i}Page`);
}