import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css";

const AddProduct = ({ onProductAdded }) => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    stock: "",
    price: "",
    category: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:4000/api/products",
        product
      );
      onProductAdded(response.data);
      setProduct({
        name: "",
        description: "",
        stock: "",
        price: "",
        category: "",
      });
    } catch (error) {
      console.error("Error al agregar el producto:", error);
      alert("Hubo un error al agregar el producto.");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Agregar Nuevo Producto</h2>
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-row">
          <input
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Nombre del producto"
            required
          />
          <input
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="Categoría"
            required
          />
        </div>

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Descripción"
          required
        ></textarea>

        <div className="form-row">
          <input
            name="stock"
            type="number"
            value={product.stock}
            onChange={handleChange}
            placeholder="Stock"
            required
          />
          <input
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
            placeholder="Precio (S/)"
            required
          />
        </div>

        <button type="submit" className="btn-submit">
          Agregar Producto
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
