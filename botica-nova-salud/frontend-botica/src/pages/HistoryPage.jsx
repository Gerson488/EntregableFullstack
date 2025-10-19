import React, { useState, useEffect } from "react";
import axios from "axios";
import "./HistoryPage.css";

const HistoryPage = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/sales");
        setSales(data);
      } catch (error) {
        console.error("Error al obtener el historial:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSales();
  }, []);

  if (loading) return <p className="loading">Cargando historial...</p>;

  return (
    <div className="history-container">
      <h2> Historial de Ventas</h2>

      {sales.length === 0 ? (
        <p className="no-sales">Aún no hay ventas registradas.</p>
      ) : (
        <div className="sales-grid">
          {sales.map((sale) => (
            <div key={sale._id} className="sale-card">
              <div className="sale-header">
                <h3>Venta #{sale._id.slice(-5).toUpperCase()}</h3>
                <span className="date">
                  {new Date(sale.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="sale-info">
                <p>
                  <strong>Total:</strong>{" "}
                  <span className="amount">
                    S/ {sale.totalAmount.toFixed(2)}
                  </span>
                </p>
                <p>
                  <strong>Productos:</strong>
                </p>
                <ul>
                  {sale.products.map((item) => (
                    <li key={item._id}>
                      {item.productId?.name ?? "Producto no disponible"}{" "}
                      <span className="qty">x{item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
