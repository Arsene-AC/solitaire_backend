const express = require('express');
const cors = require('cors');
require('dotenv').config();
const errorHandler = require('./src/middlewares/errorHandler');

const stateRoutes = require('./src/routes/state');

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use(stateRoutes);

// Gestion des erreurs
app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});