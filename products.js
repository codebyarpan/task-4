const products = [
  { name: "Wireless Headphones", category: "Electronics", price: 45, rating: 4.5 },
  { name: "Smart Watch", category: "Electronics", price: 90, rating: 4.2 },
  { name: "USB Cable", category: "Electronics", price: 8, rating: 3.9 },
  { name: "Cotton T-Shirt", category: "Clothing", price: 15, rating: 4.0 },
  { name: "Denim Jacket", category: "Clothing", price: 60, rating: 4.6 },
  { name: "Running Shoes", category: "Clothing", price: 35, rating: 4.3 },
  { name: "JavaScript Basics", category: "Books", price: 12, rating: 4.7 },
  { name: "CSS Mastery", category: "Books", price: 18, rating: 4.4 },
  { name: "Web Dev Handbook", category: "Books", price: 25, rating: 4.1 }
];

const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const sortBy = document.getElementById('sortBy');
const productGrid = document.getElementById('productGrid');

function renderProducts() {
  let filtered = [...products];

  const category = categoryFilter.value;
  const maxPrice = parseFloat(priceFilter.value);
  const sort = sortBy.value;

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  filtered = filtered.filter(p => p.price <= maxPrice);

  if (sort === 'priceLow') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'priceHigh') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  productGrid.innerHTML = '';

  if (filtered.length === 0) {
    productGrid.innerHTML = '<p>No products match your filters.</p>';
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating} ★</p>
    `;
    productGrid.appendChild(card);
  });
}

categoryFilter.addEventListener('change', renderProducts);
priceFilter.addEventListener('change', renderProducts);
sortBy.addEventListener('change', renderProducts);

renderProducts();
