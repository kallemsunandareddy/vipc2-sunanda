import React from 'react';

const CATEGORIES = [
  { id: 1, name: "Women's", image: 'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?w=300&q=80' },
  { id: 2, name: "Men's", image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=300&q=80' },
  { id: 3, name: "Electronics", image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&q=80' },
  { id: 4, name: "Groceries", image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&q=80' },
  { id: 5, name: "Home Decor", image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&q=80' },
  { id: 6, name: "Sports", image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&q=80' },
  { id: 7, name: "Footwear", image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80' },
  { id: 8, name: "Kids", image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=300&q=80' },
];

const CategoryGrid = ({ setCurrentPage, onCategoryClick }) => {
  return (
    <div className="category-section" style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: '#1F2937', fontSize: '1.5rem', fontWeight: 'bold' }}>Shop by Category</h2>
      <div className="category-grid-container">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="category-card-square"
            onClick={() => {
              if (onCategoryClick) onCategoryClick(cat.name);
              if (setCurrentPage) setCurrentPage('products');
            }}
          >
            <div className="category-card-img-wrapper">
              <img src={cat.image} alt={cat.name} />
            </div>
            <div className="category-card-title">{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
