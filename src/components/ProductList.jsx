import React, { useState } from "react";

const ProductList = () => {
  // Step 1: Predefined products array
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Mouse", price: 800, category: "Electronics" },
    { name: "Backpack", price: 1200, category: "Bags" },
    { name: "Handbag", price: 2500, category: "Bags" },
  ];

  // Step 2: State to store selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Step 3: Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Step 4: Unique categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div style={styles.container}>
      <h2>🛍️ Product List with Category Filter</h2>

      {/* Category Filter Dropdown */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={styles.dropdown}
      >
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Product Display */}
      <div style={styles.productContainer}>
        {filteredProducts.map((product, index) => (
          <div key={index} style={styles.card}>
            <h3>{product.name}</h3>
            <p>💰 Price: ₹{product.price}</p>
            <p>📦 Category: {product.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  dropdown: {
    margin: "10px",
    padding: "8px",
    fontSize: "16px",
  },
  productContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "15px",
    marginTop: "20px",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    width: "200px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
};

export default ProductList;
