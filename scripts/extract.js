const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// The header ends right before the Revolution Slider or the main content section
const headerEndMarker = '<!--==============\r\n         Header end \r\n         =================-->';
const headerEndMarkerUnix = '<!--==============\n         Header end \n         =================-->';

let startIdx = html.indexOf(headerEndMarker);
if (startIdx === -1) {
    startIdx = html.indexOf(headerEndMarkerUnix);
    if (startIdx !== -1) startIdx += headerEndMarkerUnix.length;
} else {
    startIdx += headerEndMarker.length;
}

// The footer starts with this comment block
const footerStartMarker = '<!--=================================\r\nFooter\r\n=================================-->';
const footerStartMarkerUnix = '<!--=================================\nFooter\n=================================-->';

let endIdx = html.indexOf(footerStartMarker);
if (endIdx === -1) {
    endIdx = html.indexOf(footerStartMarkerUnix);
}

// Fallback if markers aren't exactly matching
if (startIdx === -1) startIdx = html.indexOf('<!-- START Home 1 REVOLUTION SLIDER');
if (endIdx === -1) endIdx = html.lastIndexOf('<!--=================================', html.indexOf('Footer'));

if (startIdx > -1 && endIdx > -1) {
    let content = html.substring(startIdx, endIdx);
    content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');
    const pageCode = 'export default function HomePage() {\n  return (\n    <div dangerouslySetInnerHTML={{ __html: `' + content + '` }} suppressHydrationWarning />\n  );\n}\n';
    fs.writeFileSync('src/app/page.tsx', pageCode);
    console.log('SUCCESS');
} else {
    console.log('FAIL: ', startIdx, endIdx);
}