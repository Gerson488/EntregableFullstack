import React from 'react';
import { Link } from 'react-router-dom'; 
import ProductList from '../components/ProductList';

const HomePage = () => {
    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <Link to="/add">
                    <button className="btn-add-new">Agregar Nuevo Producto</button>
                </Link>
            </div>
            <ProductList />
        </div>
    );
};

export default HomePage;