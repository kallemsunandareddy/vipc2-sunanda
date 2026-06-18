const fs = require('fs');

const categories = [
  { name: "Women's", keyword: 'womens,fashion' },
  { name: "Men's", keyword: 'mens,fashion' },
  { name: "Electronics", keyword: 'electronics,gadgets' },
  { name: "Groceries", keyword: 'groceries,food' },
  { name: "Home Decor", keyword: 'homedecor,interior' },
  { name: "Sports", keyword: 'sports,equipment' },
  { name: "Footwear", keyword: 'shoes,sneakers' },
  { name: "Kids", keyword: 'kids,toys' }
];

let mockProducts = '';
let idCounter = 1;

categories.forEach(cat => {
  mockProducts += `  // ── ${cat.name} (15) ──────────────────────────────────────\n`;
  for (let i = 1; i <= 15; i++) {
    const price = Math.floor(Math.random() * 4000) + 2000; // 2000 to 6000
    mockProducts += `  { _id: 'prod_${idCounter}', name: '${cat.name} Item ${i}', brand: 'Premium Brand', description: 'High quality ${cat.name.toLowerCase()} item', price: ${price}, category: "${cat.name}", imageUrl: 'https://images.unsplash.com/featured/300x300?${cat.keyword}&sig=${idCounter}' },\n`;
    idCounter++;
  }
  mockProducts += '\n';
});

const filePath = './src/components/ProductList.jsx';
let content = fs.readFileSync(filePath, 'utf-8');

// Replace MOCK_PRODUCTS array content
const mockProductsRegex = /const MOCK_PRODUCTS = \[([\s\S]*?)\];/;
content = content.replace(mockProductsRegex, `const MOCK_PRODUCTS = [\n${mockProducts}];`);

// Replace CATEGORIES array
const categoriesRegex = /const CATEGORIES = \[[^\]]*\];/;
const newCategories = 'const CATEGORIES = ["All", "Women\'s", "Men\'s", "Electronics", "Groceries", "Home Decor", "Sports", "Footwear", "Kids"];';
content = content.replace(categoriesRegex, newCategories);

fs.writeFileSync(filePath, content);
console.log('Successfully updated ProductList.jsx');
