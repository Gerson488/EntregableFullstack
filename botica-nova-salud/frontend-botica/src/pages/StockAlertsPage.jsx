import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./StockAlertsPage.css";

const STOCK_THRESHOLD = 20;

const StockAlertsPage = () => {
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/products");
        const filtered = data.filter((product) => product.stock <= STOCK_THRESHOLD);
        setLowStockProducts(filtered);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="alerts-page">
      <div className="alerts-header">
        <h1>Alertas de Stock Bajo</h1>
        <p>Mostrando productos con {STOCK_THRESHOLD} unidades o menos.</p>
      </div>

      {lowStockProducts.length > 0 ? (
        <div className="table-container">
          <table className="alerts-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Stock Actual</th>
                <th>Categoría</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {lowStockProducts.map((product) => (
                <tr key={product._id} className="low-stock-row">
                  <td>{product.name}</td>
                  <td className="stock-number">{product.stock}</td>
                  <td>{product.category}</td>
                  <td>
                    <Link to={`/edit/${product._id}`}>
                      <button className="btn btn-review">Revisar</button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-alerts">
          <h3>🎉 ¡Excelente trabajo!</h3>
          <p>No hay productos con stock bajo.</p>
        </div>
      )}
    </div>
  );
};

export default StockAlertsPage;
