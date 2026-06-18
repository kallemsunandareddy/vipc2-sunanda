const fs = require('fs');
const filePath = './src/components/ProductList.jsx';
let content = fs.readFileSync(filePath, 'utf-8');

// Replace quotes in names
content = content.replace(/'(Women's Item \d+)'/g, `"$1"`);
content = content.replace(/'(Men's Item \d+)'/g, `"$1"`);

// Replace quotes in descriptions
content = content.replace(/'High quality women's item'/g, `"High quality women's item"`);
content = content.replace(/'High quality men's item'/g, `"High quality men's item"`);

fs.writeFileSync(filePath, content);
console.log('Fixed quotes in ProductList.jsx');
