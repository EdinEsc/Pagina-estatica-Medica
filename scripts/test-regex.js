const str = '<a href="about-us.html">';
const entryHtml = 'about-us.html';
const regex = new RegExp(`(href|action)=["']\\/?${entryHtml}(\\#[^"']*)?["']`, 'g');
console.log(str.replace(regex, `$1="/about$2"`));