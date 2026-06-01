const mongoose = require('mongoose');

// Définir la structure d'une tâche
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlength: 100
    },
    description: {
        type: String,
        required: false
    },
    status: {
        type: String,
        enum: ['A faire', 'En cours', 'Termine'],
        default: 'A faire'
    }
});

// Exporter le modèle
module.exports = mongoose.model('Task', taskSchema);