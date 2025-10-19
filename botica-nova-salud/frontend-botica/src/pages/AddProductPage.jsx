import React from 'react';
import { useNavigate } from 'react-router-dom';
import AddProduct from '../components/AddProduct';

const AddProductPage = () => {
    const navigate = useNavigate(); 

    const handleProductAdded = () => {
        navigate('/');
    };

    return <AddProduct onProductAdded={handleProductAdded} />;
};

export default AddProductPage;