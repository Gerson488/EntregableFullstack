const { Router } = require('express');
const Sale = require('../models/Sale');
const Product = require('../models/Product');

const router = Router();

router.post('/', async (req, res) => {
    const { products, totalAmount } = req.body;

    if (!products || products.length === 0) {
        return res.status(400).json({ message: 'La lista de productos no puede estar vacía.' });
    }

    try {
        for (const item of products) {
            await Product.findByIdAndUpdate(item.productId, {
                $inc: { stock: -item.quantity }
            });
        }

        const newSale = new Sale({ products, totalAmount });
        await newSale.save();

        res.status(201).json({ message: 'Venta registrada exitosamente', sale: newSale });

    } catch (error) {
        res.status(500).json({ message: 'Error al registrar la venta', error });
    }
});

router.get('/', async (req, res) => {
    try {
        const sales = await Sale.find().populate('products.productId', 'name');
        res.status(200).json(sales);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las ventas', error });
    }
});


module.exports = router;