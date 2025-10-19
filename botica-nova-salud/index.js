const express = require('express');
const cors = require('cors'); 
require('./dataBase/connection');
require('dotenv').config();

const app = express();

app.use(cors()); 
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.use('/api/products', require('./routes/products.routes'));
app.use('/api/sales', require('./routes/sales.routes'));

app.get('/', (req, res) => {
    res.send('¡API de la Botica Nova Salud funcionando!');
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});