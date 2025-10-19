const { Schema, model } = require('mongoose');

const SaleSchema = new Schema({
    products: [
        {
            productId: {
                type: Schema.Types.ObjectId, 
                ref: 'Product', 
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 1 
            },
            price: {
                type: Number, 
                required: true
            }
        }
    ],
    totalAmount: {
        type: Number,
        required: [true, 'El monto total es obligatorio']
    }
}, {
    timestamps: true
});

module.exports = model('Sale', SaleSchema);