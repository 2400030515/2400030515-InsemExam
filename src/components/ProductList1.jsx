import React, { useState } from "react";

function ProductList1() {
  const products = [
    {
      id: 1,
      name: "KL Hoodie",
      price: "₹799",
      shortDesc: "Warm and stylish university hoodie.",
      image: "https://via.placeholder.com/200x150.png?text=KL+Hoodie",
      fullDesc:
        "This KL University hoodie is perfect for chilly evenings on campus. Made with soft cotton and polyester blend, it ensures comfort and durability."
    },
    {
      id: 2,
      name: "KL Water Bottle",
      price: "₹299",
      shortDesc: "Eco-friendly and reusable bottle.",
      image: "https://via.placeholder.com/200x150.png?text=KL+Bottle",
      fullDesc:
        "Stay hydrated with our stainless-steel, eco-friendly KL water bottle. It keeps your drinks cold for 12 hours and hot for 6 hours."
    },
    {
      id: 3,
      name: "KL Notebook",
      price: "₹149",
      shortDesc: "Premium spiral notebook with KL branding.",
      image: "https://via.placeholder.com/200x150.png?text=KL+Notebook",
      fullDesc:
        "Take your lecture notes in style! This KL-branded spiral notebook features 150 high-quality ruled pages and a durable cover."
    }
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  const openPopup = (product) => {
    setSelectedProduct(product);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  return (
    <div>
      {/* Inline CSS */}
      <style>{`
        .product-container {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
          padding: 20px;
        }

        .product-card {
          width: 220px;
          padding: 15px;
          border: 1px solid #ccc;
          border-radius: 12px;
          text-align: center;
          background-color: #f9f9f9;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: scale(1.05);
          background-color: #e3f2fd;
        }

        .popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .popup-content {
          background: #fff;
          padding: 25px;
          border-radius: 15px;
          width: 350px;
          text-align: center;
          box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
          animation: popupFade 0.3s ease-in-out;
        }

        @keyframes popupFade {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .popup-content img {
          width: 100%;
          height: auto;
          border-radius: 10px;
          margin-bottom: 15px;
        }

        .close-btn {
          background-color: #ff5252;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
          margin-top: 10px;
        }

        .close-btn:hover {
          background-color: #d32f2f;
        }
      `}</style>

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        KL University Online Store
      </h2>

      <div className="product-container">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => openPopup(product)}
          >
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup-content">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h2>{selectedProduct.name}</h2>
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
            <button onClick={closePopup} className="close-btn">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList1;
