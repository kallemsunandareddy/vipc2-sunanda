const fs = require('fs');
const filePath = './src/components/ProductList.jsx';
let content = fs.readFileSync(filePath, 'utf-8');

content = content.replace(/imageUrl: 'https:\/\/images\.unsplash\.com\/featured\/300x300\?([^&]+)&sig=(\d+)'/g, (match, p1, p2) => {
  let keyword = 'fashion';
  if (p1.includes('womens')) keyword = 'woman,fashion';
  else if (p1.includes('mens')) keyword = 'man,fashion';
  else if (p1.includes('electronics')) keyword = 'electronics';
  else if (p1.includes('groceries')) keyword = 'groceries';
  else if (p1.includes('homedecor')) keyword = 'furniture';
  else if (p1.includes('sports')) keyword = 'sports';
  else if (p1.includes('shoes')) keyword = 'shoes';
  else if (p1.includes('kids')) keyword = 'toys';
  
  return `imageUrl: 'https://loremflickr.com/300/300/${keyword}?lock=${p2}'`;
});

fs.writeFileSync(filePath, content);
console.log('Fixed image URLs in ProductList.jsx');
