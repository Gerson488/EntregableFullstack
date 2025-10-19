import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    const confirmed = window.confirm("¿Seguro que deseas eliminar este producto?");
    if (confirmed) {
      try {
        await axios.delete(`http://localhost:4000/api/products/${productId}`);
        setProducts(products.filter((p) => p._id !== productId));
      } catch (error) {
        console.error("Error al eliminar el producto:", error);
        alert("No se pudo eliminar el producto.");
      }
    }
  };

  return (
    <div className="page-container">
      <h1 className="title">Gestión de Inventario</h1>
      <p className="subtitle">Visualiza, edita o elimina los productos disponibles</p>

      <div className="card-grid">
        {products.length === 0 ? (
          <p className="no-products">No hay productos registrados.</p>
        ) : (
          products.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="card-header">
                <h2>{product.name}</h2>
                <span className="category">{product.category}</span>
              </div>
              <p className="description">{product.description}</p>

              <div className="card-info">
                <p><strong>Stock:</strong> {product.stock}</p>
                <p><strong>Precio:</strong> S/ {product.price.toFixed(2)}</p>
              </div>

              <div className="card-actions">
                <Link to={`/edit/${product._id}`}>
                  <button className="btn btn-edit">Editar</button>
                </Link>
                <button
                  className="btn btn-delete"
                  onClick={() => handleDelete(product._id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;
