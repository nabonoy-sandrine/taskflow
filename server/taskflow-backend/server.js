// Charger les variables d'environnement
require('dotenv').config();

// Importer les modules
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Importer les routes
const taskRoutes = require('./routes/taskRoutes');

// Créer l'application Express
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

//  Middlewares
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

//  Connexion à MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log(' Connecté à MongoDB !'))
    .catch((err) => console.log(' Erreur MongoDB :', err));

// Route de test
app.get('/api/ping', (req, res) => {
    res.status(200).json({ message: "Serveur TaskFlow operationnel" });
});

//  Routes des tâches
app.use('/api/tasks', taskRoutes);

// Lancer le serveur
app.listen(PORT, () => {
    console.log(`Serveur TaskFlow lancé sur http://localhost:${PORT}`);
});