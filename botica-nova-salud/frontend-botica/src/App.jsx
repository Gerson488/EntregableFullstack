import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';
import PosPage from './pages/PosPage';
import HistoryPage from './pages/HistoryPage';
import StockAlertsPage from './pages/StockAlertsPage';
import Navbar from './components/Navbar';
import ReportsPage from './pages/ReportsPage'; 
import './App.css';

function App() {
  return (
    <div className="container">
      <h1>Gestión de la Botica Nova Salud</h1>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddProductPage />} />
        <Route path="/edit/:productId" element={<EditProductPage />} />
        <Route path="/pos" element={<PosPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/alerts" element={<StockAlertsPage />} /> 
        <Route path="/reports" element={<ReportsPage />} /> 
      </Routes>
    </div>
  );
}

export default App;