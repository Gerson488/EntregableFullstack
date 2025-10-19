const { Schema, model } = require('mongoose');

const ProductSchema = new Schema({
    name: {
        type: String,
        required: [true, 'El nombre del producto es obligatorio'],
        trim: true 
    },
    description: {
        type: String,
        required: [true, 'La descripción es obligatoria']
    },
    stock: {
        type: Number,
        required: [true, 'El stock es obligatorio'],
        default: 0 
    },
    price: {
        type: Number,
        required: [true, 'El precio es obligatorio']
    },
    category: {
        type: String,
        required: [true, 'La categoría es obligatoria']
    }
}, {

    timestamps: true 
});
module.exports = model('Product', ProductSchema);