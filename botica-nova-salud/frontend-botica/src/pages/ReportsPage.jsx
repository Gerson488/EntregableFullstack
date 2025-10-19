import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ReportsPage.css";

const ReportsPage = () => {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [salesRes, productsRes] = await Promise.all([
          axios.get("http://localhost:4000/api/sales"),
          axios.get("http://localhost:4000/api/products"),
        ]);
        setSales(salesRes.data);
        setProducts(productsRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar los datos:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalInventoryValue = products.reduce(
    (total, p) => total + p.stock * p.price,
    0
  );
  const totalSalesValue = sales.reduce(
    (total, s) => total + s.totalAmount,
    0
  );

  const getTopSellingProducts = () => {
    const productCount = {};
    sales.forEach((sale) => {
      sale.products.forEach((item) => {
        if (item.productId) {
          productCount[item.productId.name] =
            (productCount[item.productId.name] || 0) + item.quantity;
        }
      });
    });
    return Object.entries(productCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  };

  const topProducts = loading ? [] : getTopSellingProducts();

  if (loading) {
    return <p className="loading">Cargando reportes...</p>;
  }

  return (
    <div className="reports-page">
      <h1 className="reports-title"> Reportes de Gestión</h1>
      <p className="reports-subtitle">
        Visualiza el resumen general de tu inventario y tus ventas.
      </p>

      <div className="reports-grid">
        <div className="report-card highlight-blue">
          <h3>Resumen de Ventas</h3>
          <p className="metric">{sales.length}</p>
          <p className="label">Ventas Totales</p>
          <p className="metric">S/ {totalSalesValue.toFixed(2)}</p>
          <p className="label">Ingresos Totales</p>
        </div>

        <div className="report-card highlight-green">
          <h3>Top 5 Productos Más Vendidos</h3>
          {topProducts.length > 0 ? (
            <ol>
              {topProducts.map(([name, count]) => (
                <li key={name}>
                  {name} <span>({count} uds.)</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="no-data">No hay ventas registradas aún.</p>
          )}
        </div>

        <div className="report-card highlight-orange">
          <h3>Inventario Actual</h3>
          <p className="metric">{products.length}</p>
          <p className="label">Productos Diferentes</p>
          <p className="metric">S/ {totalInventoryValue.toFixed(2)}</p>
          <p className="label">Valor Total del Inventario</p>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
