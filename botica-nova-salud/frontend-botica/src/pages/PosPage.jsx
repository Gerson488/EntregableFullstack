import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./PosPage.css";

const PosPage = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get("http://localhost:4000/api/products");
      setProducts(data);
    };
    fetchProducts();
  }, []);

  const addToCart = (productToAdd) => {
    const existing = cart.find((item) => item._id === productToAdd._id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === productToAdd._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...productToAdd, quantity: 1 }]);
    }
  };

  const handleQuantityChange = (productToUpdate, amount) => {
    const updatedCart = cart
      .map((item) =>
        item._id === productToUpdate._id
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCompleteSale = async () => {
    if (cart.length === 0) {
      alert("El carrito está vacío.");
      return;
    }
    const saleDetails = {
      products: cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount: cartTotal,
    };

    try {
      await axios.post("http://localhost:4000/api/sales", saleDetails);
      alert("¡Venta registrada exitosamente!");
      navigate("/history");
    } catch (error) {
      console.error("Error al registrar la venta:", error);
      alert("No se pudo registrar la venta.");
    }
  };

  return (
    <div className="pos-container">
      {/* --- Sección de Productos --- */}
      <div className="product-section">
        <h1 className="section-title"> Productos Disponibles</h1>
        <div className="product-grid">
          {products.map((product) => (
            <div
              key={product._id}
              className="product-card"
              onClick={() => addToCart(product)}
            >
              <h4>{product.name}</h4>
              <p className="price">S/ {product.price.toFixed(2)}</p>
              <p className="stock">
                Stock: <strong>{product.stock}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* --- Sección del Carrito --- */}
      <div className="cart-section">
        <h2>Carrito de Compras</h2>
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item._id} className="cart-item">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-subtotal">
                  S/ {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
              <div className="quantity-controls">
                <button onClick={() => handleQuantityChange(item, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>

        <hr />
        <h3 className="total">
          Total: <span>S/ {cartTotal.toFixed(2)}</span>
        </h3>
        <button className="btn-complete" onClick={handleCompleteSale}>
           Completar Venta
        </button>
      </div>
    </div>
  );
};

export default PosPage;
