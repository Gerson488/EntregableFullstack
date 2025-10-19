import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../components/AddProduct.css';

const EditProductPage = () => {
    const [product, setProduct] = useState({ name: '', description: '', stock: '', price: '', category: '' });
    const { productId } = useParams(); 
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/api/products/${productId}`);
                setProduct(response.data);
            } catch (error) {
                console.error("Error al cargar el producto:", error);
            }
        };
        fetchProduct();
    }, [productId]);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:4000/api/products/${productId}`, product);
            navigate('/'); 
        } catch (error) {
            console.error("Error al actualizar el producto:", error);
            alert("No se pudo actualizar el producto.");
        }
    };

    return (
        <div className="form-container">
            <h2>Editar Producto</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" value={product.name} onChange={handleChange} placeholder="Nombre del Producto" required />
                <input name="description" value={product.description} onChange={handleChange} placeholder="Descripción" required />
                <input name="stock" type="number" value={product.stock} onChange={handleChange} placeholder="Stock" required />
                <input name="price" type="number" value={product.price} onChange={handleChange} placeholder="Precio (S/)" required />
                <input name="category" value={product.category} onChange={handleChange} placeholder="Categoría" required />
                <button type="submit">Actualizar Producto</button>
            </form>
        </div>
    );
};

export default EditProductPage;